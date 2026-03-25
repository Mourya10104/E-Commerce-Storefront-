"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { Button } from "../ui/Button";
import { useCartStore } from "@/store/cart";
import { StarRating } from "./StarRating";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { Price } from "./Price";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white p-3 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 dark:bg-gray-900 border border-transparent hover:border-accent/10 shadow-sm dark:shadow-none">
      <Link href={`/products/${product.id}`} className="relative aspect-[4/5] overflow-hidden rounded-xl mb-4 bg-stone-50 dark:bg-gray-800 transition-colors group-hover:bg-white dark:group-hover:bg-gray-700 shadow-sm border border-stone-100 dark:border-gray-800">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-6 transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleItem(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            isWishlisted 
              ? "bg-accent text-primary scale-110" 
              : "bg-white/80 dark:bg-gray-900/80 text-gray-400 hover:text-accent opacity-0 group-hover:opacity-100"
          }`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        <div className="absolute inset-x-3 bottom-3 translate-y-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button
            className="w-full shadow-lg"
            variant="secondary"
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
          >
            Add to Cart
          </Button>
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-1">
        <StarRating rate={product.rating.rate} count={product.rating.count} size={14} />
        <Link href={`/products/${product.id}`} className="mt-2 mb-1 text-sm font-bold text-primary dark:text-gray-100 group-hover:text-accent line-clamp-1 transition-colors">
          {product.title}
        </Link>
        <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
          {product.category}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <Price amount={product.price} className="text-lg font-black text-primary dark:text-white" />
        </div>
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl bg-white dark:bg-gray-900 p-3 h-[420px] shadow-sm border border-stone-100 dark:border-gray-800 animate-pulse">
      <div className="aspect-[4/5] rounded-xl bg-stone-100 dark:bg-gray-800 mb-6" />
      <div className="space-y-4 px-2">
        <div className="h-4 w-1/3 bg-stone-100 dark:bg-gray-800 rounded-full" />
        <div className="h-6 w-full bg-stone-100 dark:bg-gray-800 rounded-full" />
        <div className="h-3 w-1/2 bg-stone-100 dark:bg-gray-800 rounded-full" />
      </div>
    </div>
  );
}
