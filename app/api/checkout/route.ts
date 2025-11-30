import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe/config";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { packageId } = body;

    if (!packageId) {
      return NextResponse.json(
        { error: "Package ID is required" },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const userId = (session.user as any).id;

    // Fetch package details
    const { data: packageData, error: packageError } = await supabase
      .from("packages")
      .select("*")
      .eq("id", packageId)
      .eq("is_active", true)
      .single();

    if (packageError || !packageData) {
      return NextResponse.json(
        { error: "Package not found" },
        { status: 404 }
      );
    }

    // Get user email for Stripe
    const { data: userData } = await supabase
      .from("users")
      .select("email")
      .eq("id", userId)
      .single();

    if (!userData?.email) {
      return NextResponse.json(
        { error: "User email not found" },
        { status: 400 }
      );
    }

    // Create Stripe checkout session
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 
                    (request.headers.get("origin") || "http://localhost:3000");

    let stripeSession;

    if (packageData.billing_cycle === "ONE_TIME") {
      // One-time payment
      stripeSession = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        customer_email: userData.email,
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: packageData.name,
                description: packageData.description,
              },
              unit_amount: Math.round(parseFloat(packageData.price.toString()) * 100), // Convert to cents
            },
            quantity: 1,
          },
        ],
        success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/checkout/cancel`,
        metadata: {
          userId,
          packageId,
          type: "one_time",
        },
      });
    } else {
      // Subscription payment
      // First, create or get a Stripe customer
      let customerId: string;
      
      // Check if user already has a Stripe customer ID stored
      const { data: existingSubscription } = await supabase
        .from("subscriptions")
        .select("stripe_subscription_id")
        .eq("user_id", userId)
        .not("stripe_subscription_id", "is", null)
        .limit(1)
        .single();

      if (existingSubscription?.stripe_subscription_id) {
        // Get customer from existing subscription
        const subscription = await stripe.subscriptions.retrieve(
          existingSubscription.stripe_subscription_id
        );
        customerId = subscription.customer as string;
      } else {
        // Create new customer
        const customer = await stripe.customers.create({
          email: userData.email,
          metadata: {
            userId,
          },
        });
        customerId = customer.id;
      }

      // Create Stripe price if it doesn't exist (or use existing)
      // For simplicity, we'll create a price on the fly
      const price = await stripe.prices.create({
        currency: "usd",
        unit_amount: Math.round(parseFloat(packageData.price.toString()) * 100),
        recurring: {
          interval: packageData.billing_cycle === "MONTHLY" ? "month" : "year",
        },
        product_data: {
          name: packageData.name,
          description: packageData.description,
        },
      });

      stripeSession = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "subscription",
        customer: customerId,
        line_items: [
          {
            price: price.id,
            quantity: 1,
          },
        ],
        success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/checkout/cancel`,
        metadata: {
          userId,
          packageId,
          type: "subscription",
        },
        subscription_data: {
          metadata: {
            userId,
            packageId,
          },
        },
      });
    }

    return NextResponse.json({ 
      sessionId: stripeSession.id,
      url: stripeSession.url 
    });
  } catch (error: any) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create checkout session" },
      { status: 500 }
    );
  }
}

