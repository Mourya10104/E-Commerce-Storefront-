import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";
import { CartItem } from "@/types";

export async function POST(req: Request) {
  try {
    const { items } = await req.json() as { items: CartItem[] };

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    const total = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    // --- STRIPE SIMULATION FOR DEMO ---
    if (process.env.STRIPE_SECRET_KEY === "sk_test_sample") {
      const mockId = "pi_mock_" + Math.random().toString(36).substring(7);
      return NextResponse.json({
        clientSecret: `${mockId}_secret_mock`,
      });
    }
    // ----------------------------------

    // Stripe expects amount in cents
    const amount = Math.round(total * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      metadata: {
        integration_check: "accept_a_payment",
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
