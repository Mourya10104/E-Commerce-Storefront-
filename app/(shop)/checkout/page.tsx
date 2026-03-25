"use client";

import { useCartStore } from "@/store/cart";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { CheckoutForm } from "@/components/shop/CheckoutForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

export default function CheckoutPage() {
  const { items, getTotal } = useCartStore();
  const total = getTotal();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  if (items.length === 0) {
    redirect("/products");
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <Link 
        href="/cart" 
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-accent mb-12 transition-all"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Cart
      </Link>

      <h1 className="text-5xl font-black mb-12 text-primary dark:text-gray-100 logo">Checkout.</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-[2rem] shadow-sm border border-stone-100 dark:border-gray-800">
            <h2 className="text-xl font-black mb-10 text-primary dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-4">
              Shipping & Payment
            </h2>
            <Elements stripe={stripePromise}>
              <CheckoutForm total={total} items={items} />
            </Elements>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-primary text-white p-8 md:p-10 rounded-[2rem] shadow-2xl sticky top-24">
            <h2 className="text-2xl font-black mb-10 text-accent italic font-serif">Order Summary</h2>
            <div className="space-y-6 mb-10 overflow-y-auto max-h-[400px] pr-4 custom-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center gap-6 group">
                  <div className="flex-1">
                    <p className="text-sm font-bold line-clamp-1 group-hover:text-accent transition-colors">{item.title}</p>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-black text-accent font-mono">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/10 pt-8 space-y-4">
              <div className="flex justify-between items-baseline pt-4 border-t border-white/10">
                <span className="text-lg font-black italic font-serif">Final Total</span>
                <span className="text-4xl font-black text-accent font-mono">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
