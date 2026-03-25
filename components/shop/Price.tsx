"use client";

import { useCurrencyStore } from "@/store/currency";
import { cn } from "@/lib/utils";

interface PriceProps {
  amount: number;
  className?: string;
  showOriginal?: boolean;
}

export function Price({ amount, className, showOriginal = false }: PriceProps) {
  const { formatPrice } = useCurrencyStore();

  return (
    <span className={cn("font-mono", className)}>
      {formatPrice(amount)}
    </span>
  );
}
