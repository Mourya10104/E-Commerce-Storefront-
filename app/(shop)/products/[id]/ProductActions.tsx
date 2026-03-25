"use client";

import { useState } from "react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import ProductWishlistButton from "./ProductWishlistButton";

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
          Selection Quantity
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 p-1 bg-stone-100 dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-10 text-center font-black text-primary">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        <Button 
          size="lg" 
          className="w-full md:w-auto min-w-[240px] gap-3 shadow-xl shadow-primary/10"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-5 w-5 text-accent" />
          ADD TO CART
        </Button>

        <ProductWishlistButton product={product} />
      </div>
    </div>
  );
}
