"use client";

import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { Product } from "@/types";
import { Button } from "@/components/ui/Button";

interface ProductWishlistButtonProps {
  product: Product;
}

export default function ProductWishlistButton({ product }: ProductWishlistButtonProps) {
  const { toggleItem, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => toggleItem(product)}
      className={`rounded-full transition-all duration-300 ${
        isWishlisted 
          ? "bg-accent border-accent text-primary scale-110" 
          : "border-stone-200 dark:border-gray-800 text-gray-400 hover:text-accent"
      }`}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
    </Button>
  );
}
