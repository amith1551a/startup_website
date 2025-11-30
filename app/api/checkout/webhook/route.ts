import { NextRequest, NextResponse } from "next/server";
import { stripe, STRIPE_WEBHOOK_SECRET } from "@/lib/stripe/config";
import { createClient } from "@/lib/supabase/server";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "Missing stripe signature or webhook secret" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      STRIPE_WEBHOOK_SECRET
    );
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return NextResponse.json(
      { error: `Webhook Error: ${err.message}` },
      { status: 400 }
    );
  }

  const supabase = await createClient();

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const packageId = session.metadata?.packageId;
        const type = session.metadata?.type;

        if (!userId || !packageId) {
          console.error("Missing userId or packageId in checkout session metadata");
          break;
        }

        if (type === "one_time") {
          // For one-time payments, we might want to create a subscription record
          // or handle it differently based on business logic
          // For now, we'll create a subscription record with status ACTIVE
          const { error } = await supabase.from("subscriptions").insert({
            user_id: userId,
            package_id: packageId,
            status: "ACTIVE",
            start_date: new Date().toISOString(),
            stripe_subscription_id: null, // No subscription for one-time
          });

          if (error) {
            console.error("Error creating subscription record:", error);
          }
        } else if (type === "subscription") {
          // Get the subscription ID from the session
          const subscriptionId = session.subscription as string;

          // Calculate next billing date
          const subscription = await stripe.subscriptions.retrieve(subscriptionId);
          const nextBillingDate = new Date(subscription.current_period_end * 1000);

          // Create subscription record
          const { error } = await supabase.from("subscriptions").insert({
            user_id: userId,
            package_id: packageId,
            status: "ACTIVE",
            start_date: new Date().toISOString(),
            next_billing_date: nextBillingDate.toISOString(),
            stripe_subscription_id: subscriptionId,
          });

          if (error) {
            console.error("Error creating subscription record:", error);
          }
        }
        break;
      }

      case "customer.subscription.created": {
        const subscription = event.data.object as Stripe.Subscription;
        const userId = subscription.metadata?.userId;
        const packageId = subscription.metadata?.packageId;

        if (userId && packageId) {
          const nextBillingDate = new Date(subscription.current_period_end * 1000);

          const { error } = await supabase.from("subscriptions").upsert({
            user_id: userId,
            package_id: packageId,
            status: "ACTIVE",
            start_date: new Date().toISOString(),
            next_billing_date: nextBillingDate.toISOString(),
            stripe_subscription_id: subscription.id,
          });

          if (error) {
            console.error("Error upserting subscription:", error);
          }
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const subscriptionId = subscription.id;

        // Find subscription by stripe_subscription_id
        const { data: existingSub } = await supabase
          .from("subscriptions")
          .select("id")
          .eq("stripe_subscription_id", subscriptionId)
          .single();

        if (existingSub) {
          let status: "ACTIVE" | "CANCELLED" | "PAST_DUE" | "PAUSED" = "ACTIVE";
          
          if (subscription.status === "canceled" || subscription.cancel_at_period_end) {
            status = "CANCELLED";
          } else if (subscription.status === "past_due") {
            status = "PAST_DUE";
          } else if (subscription.status === "paused" || subscription.status === "unpaid") {
            status = "PAUSED";
          }

          const nextBillingDate = subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null;

          const { error } = await supabase
            .from("subscriptions")
            .update({
              status,
              next_billing_date: nextBillingDate?.toISOString() || null,
              updated_at: new Date().toISOString(),
            })
            .eq("id", existingSub.id);

          if (error) {
            console.error("Error updating subscription:", error);
          }
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const subscriptionId = subscription.id;

        const { error } = await supabase
          .from("subscriptions")
          .update({
            status: "CANCELLED",
            updated_at: new Date().toISOString(),
          })
          .eq("stripe_subscription_id", subscriptionId);

        if (error) {
          console.error("Error cancelling subscription:", error);
        }
        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice;
        const subscriptionId = invoice.subscription as string;

        if (subscriptionId) {
          // Update next billing date
          const subscription = await stripe.subscriptions.retrieve(subscriptionId);
          const nextBillingDate = new Date(subscription.current_period_end * 1000);

          const { error } = await supabase
            .from("subscriptions")
            .update({
              status: "ACTIVE",
              next_billing_date: nextBillingDate.toISOString(),
              updated_at: new Date().toISOString(),
            })
            .eq("stripe_subscription_id", subscriptionId);

          if (error) {
            console.error("Error updating subscription after payment:", error);
          }
        }
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const subscriptionId = invoice.subscription as string;

        if (subscriptionId) {
          const { error } = await supabase
            .from("subscriptions")
            .update({
              status: "PAST_DUE",
              updated_at: new Date().toISOString(),
            })
            .eq("stripe_subscription_id", subscriptionId);

          if (error) {
            console.error("Error updating subscription after failed payment:", error);
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

