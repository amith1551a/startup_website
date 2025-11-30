import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe/config";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = await createClient();
    const userId = (session.user as any).id;

    // Get user's Stripe customer ID from subscriptions
    const { data: subscriptions } = await supabase
      .from("subscriptions")
      .select("stripe_subscription_id")
      .eq("user_id", userId)
      .not("stripe_subscription_id", "is", null)
      .limit(1)
      .single();

    if (!subscriptions?.stripe_subscription_id) {
      return NextResponse.json({ invoices: [] });
    }

    // Get customer ID from subscription
    const subscription = await stripe.subscriptions.retrieve(
      subscriptions.stripe_subscription_id
    );
    const customerId = subscription.customer as string;

    // Fetch invoices from Stripe
    const stripeInvoices = await stripe.invoices.list({
      customer: customerId,
      limit: 100,
    });

    const invoices = stripeInvoices.data.map((invoice) => ({
      id: invoice.id,
      amount: invoice.amount_paid,
      currency: invoice.currency,
      status: invoice.status,
      created: invoice.created,
      invoice_pdf: invoice.invoice_pdf,
    }));

    return NextResponse.json({ invoices });
  } catch (error: any) {
    console.error("Error fetching invoices:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch invoices" },
      { status: 500 }
    );
  }
}

