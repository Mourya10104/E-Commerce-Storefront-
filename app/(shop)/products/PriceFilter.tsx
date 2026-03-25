"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function PriceFilter({ minPrice, maxPrice }: { minPrice: number, maxPrice: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const currentMin = Number(searchParams.get("min")) || minPrice;
  const currentMax = Number(searchParams.get("max")) || maxPrice;
  
  const [range, setRange] = useState({ min: currentMin, max: currentMax });

  const handleApply = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("min", range.min.toString());
    params.set("max", range.max.toString());
    router.push(`/products?${params.toString()}`);
  };

  const handleReset = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("min");
    params.delete("max");
    setRange({ min: minPrice, max: maxPrice });
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="space-y-6 pt-10 border-t border-gray-200 dark:border-gray-800 mt-10">
      <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">Price Range</h2>
      <div className="space-y-6">
        <div className="flex items-center justify-between font-mono text-sm font-bold text-primary">
          <span>${range.min}</span>
          <span>${range.max}</span>
        </div>
        <div className="relative h-2 w-full">
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            step={1}
            value={range.max}
            onChange={(e) => setRange({ ...range, max: Number(e.target.value) })}
            className="absolute w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-accent dark:bg-gray-800"
            style={{ accentColor: '#e8c547' }}
          />
        </div>
        <div className="flex gap-2 pt-2">
          <Button variant="ghost" size="sm" className="flex-1 text-[10px] tracking-widest uppercase" onClick={handleReset}>
            Reset
          </Button>
          <Button size="sm" className="flex-1 text-[10px] tracking-widest uppercase" onClick={handleApply}>
            Filter
          </Button>
        </div>
      </div>
    </div>
  );
}
