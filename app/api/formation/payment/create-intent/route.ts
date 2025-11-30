import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-12-18.acacia",
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { formationId, amount, successUrl, cancelUrl } = await request.json();

    if (!formationId || !amount) {
      return NextResponse.json(
        { error: "Formation ID and amount required" },
        { status: 400 }
      );
    }

    // Use provided URLs or default to formation routes
    const defaultSuccessUrl = successUrl || `${process.env.NEXTAUTH_URL}/formation/success/${formationId}`;
    const defaultCancelUrl = cancelUrl || `${process.env.NEXTAUTH_URL}/formation/review-payment`;

    // Create Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Company Formation Service",
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: defaultSuccessUrl,
      cancel_url: defaultCancelUrl,
      metadata: {
        formationId,
        userId: (session.user as any).id,
      },
    });

    return NextResponse.json({
      clientSecret: checkoutSession.id,
      paymentIntentId: checkoutSession.payment_intent,
    });
  } catch (error: any) {
    console.error("Error creating payment intent:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create payment" },
      { status: 500 }
    );
  }
}
