"use client";

import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rate: number;
  count: number;
  size?: number;
}

export function StarRating({ rate, count, size = 16 }: StarRatingProps) {
  const fullStars = Math.floor(rate);
  const hasHalfStar = rate % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} size={size} className="fill-amber-400 text-amber-400" />
        ))}
        {hasHalfStar && <StarHalf size={size} className="fill-amber-400 text-amber-400" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} size={size} className="text-gray-200 dark:text-gray-800" />
        ))}
      </div>
      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
        ({count})
      </span>
    </div>
  );
}
