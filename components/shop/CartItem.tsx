"use client";

import Image from "next/image";
import { CartItem as CartItemType } from "@/types";
import { useCartStore } from "@/store/cart";
import { Button } from "../ui/Button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Price } from "./Price";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-center gap-6 py-6 border-b border-gray-100 dark:border-gray-800 group">
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-stone-50 dark:bg-gray-800 p-4 shadow-sm group-hover:shadow-md transition-all">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-contain p-2 transition-transform group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-primary dark:text-gray-100 line-clamp-1 italic font-serif">
              {item.title}
            </h3>
              <Price amount={item.price} className="mt-1 text-sm font-bold text-gray-400" />
            </div>
            <Price amount={item.price * item.quantity} className="text-lg font-black text-primary dark:text-gray-100" />
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 bg-stone-100 dark:bg-gray-800 rounded-full p-1 border border-gray-200 dark:border-gray-700">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-sm w-6 font-bold text-center text-primary">{item.quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
            onClick={() => removeItem(item.id)}
            aria-label="Remove item"
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
