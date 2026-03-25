"use client";

import { useCartStore } from "@/store/cart";
import { CartItem } from "@/components/shop/CartItem";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Price } from "@/components/shop/Price";

export default function CartPage() {
  const { items, getTotal } = useCartStore();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <div className="bg-white dark:bg-gray-900 p-12 rounded-[3rem] shadow-sm border border-stone-100 dark:border-gray-800 mb-10">
          <ShoppingBag className="h-20 w-20 text-accent animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
        <h1 className="text-5xl font-black mb-6 text-primary logo">Empty Bag.</h1>
        <p className="text-gray-400 font-bold mb-12 max-w-sm leading-relaxed">
          Your curation is currently empty. Explore our collection of premium pieces.
        </p>
        <Link href="/products">
          <Button size="lg" className="gap-3 px-10 tracking-[0.2em] uppercase h-16 shadow-xl shadow-primary/10">
            START BROWSING
            <ArrowLeft className="h-4 w-4 -scale-x-100" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-black mb-12 text-primary dark:text-gray-100 logo">Your Bag.</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-4 md:p-8 shadow-sm border border-stone-100 dark:border-gray-800">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-gray-400 hover:text-accent transition-all pl-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Curation
          </Link>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-gray-900 p-10 rounded-[2rem] shadow-sm border border-stone-100 dark:border-gray-800 sticky top-24">
            <h2 className="text-2xl font-black mb-10 text-primary dark:text-gray-100 italic font-serif">Summary</h2>
            <div className="space-y-6 mb-10">
              <div className="flex justify-between text-sm font-bold text-gray-400">
                <span>Subtotal</span>
                <Price amount={total} className="text-primary dark:text-gray-100 font-bold" />
              </div>
              <div className="flex justify-between text-sm font-bold text-gray-400">
                <span>Shipping</span>
                <span className="text-green-500 uppercase tracking-widest text-[10px]">Complimentary</span>
              </div>
              <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex justify-between items-baseline">
                <span className="text-lg font-black italic font-serif">Total</span>
                <Price amount={total} className="text-4xl font-black text-primary dark:text-gray-100" />
              </div>
            </div>
            <Link href="/checkout">
              <Button size="lg" className="w-full text-sm tracking-[0.2em] uppercase h-16 shadow-2xl shadow-primary/10">
                Checkout Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
