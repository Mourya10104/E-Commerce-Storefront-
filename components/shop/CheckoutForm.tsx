"use client";

import { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { useCurrencyStore } from "@/store/currency";
import { CartItem } from "@/types";

interface CheckoutFormProps {
  total: number;
  items: CartItem[];
}

export function CheckoutForm({ total, items }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const clearCart = useCartStore((state) => state.clearCart);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    try {
      // 1. Create PaymentIntent on the server
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      const { clientSecret, error: apiError } = await response.json();

      if (apiError) throw new Error(apiError);

      // --- STRIPE SIMULATION FOR DEMO ---
      if (clientSecret.includes("_mock")) {
        setTimeout(() => {
          const orderId = clientSecret.split("_")[1] || "order_mock_" + Math.random().toString(36).substring(7);
          router.push(`/order/success?orderId=${orderId}`);
        }, 1500);
        return;
      }
      // ----------------------------------

      // 2. Confirm payment on the client
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) throw new Error("Card element not found");

      const { paymentIntent, error: stripeError } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: formData.name,
              email: formData.email,
              address: { line1: formData.address },
            },
          },
        }
      );

      if (stripeError) {
        throw new Error(stripeError.message);
      }

      if (paymentIntent.status === "succeeded") {
        // Success! Redirect to success page with some order info
        // In a real app, you'd save the order to a database here
        const orderId = paymentIntent.id.replace("pi_", "order_");
        router.push(`/order/success?orderId=${orderId}`);
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <Input
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <Input
            required
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Shipping Address</label>
          <Input
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="123 Main St, New York, NY"
          />
        </div>
      </div>

      <div className="p-4 border border-gray-200 dark:border-gray-800 rounded-md bg-white dark:bg-gray-950">
        <label className="block text-sm font-medium mb-4">Card Details</label>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": { color: "#aab7c4" },
              },
              invalid: { color: "#9e2146" },
            },
          }}
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button type="submit" className="w-full h-16 text-sm tracking-widest uppercase shadow-2xl shadow-primary/10" size="lg" disabled={!stripe || loading}>
        {loading ? "Processing..." : `Pay ${useCurrencyStore.getState().formatPrice(total)}`}
      </Button>
    </form>
  );
}
