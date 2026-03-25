"use client";

import { useWishlistStore } from "@/store/wishlist";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Heart, ArrowLeft, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function WishlistPage() {
  const { items } = useWishlistStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-20 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto space-y-8">
          <div className="p-8 bg-stone-100 dark:bg-gray-900 rounded-[3rem] inline-block">
            <Heart className="h-20 w-20 text-stone-300 dark:text-gray-800" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-primary dark:text-white mb-4 logo">
              Your Wishlist is Empty
            </h1>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
              Save items you love and they will appear here. Start exploring our curated collection today.
            </p>
            <Link href="/products">
              <Button size="lg" className="rounded-full px-12">
                DISCOVER PIECES
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <div>
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-accent mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </Link>
          <h1 className="text-5xl md:text-6xl font-black text-primary dark:text-white logo tracking-tight">
            My Wishlist <span className="text-accent">({items.length})</span>
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
