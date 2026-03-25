"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export default function CategoryFilter({ 
  categories, 
  activeCategory 
}: { 
  categories: string[], 
  activeCategory?: string 
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">Categories</h2>
      <div className="flex flex-col gap-1">
        <Link
          href="/products"
          className={cn(
            "text-sm py-2 px-3 rounded-lg transition-all duration-200 border-l-4",
            !activeCategory 
              ? "bg-accent/10 border-accent text-primary font-bold shadow-sm" 
              : "border-transparent text-gray-500 hover:text-primary hover:bg-stone-100"
          )}
        >
          All Collections
        </Link>
        {categories.map((category) => (
          <Link
            key={category}
            href={`/products?category=${category}`}
            className={cn(
              "text-sm py-2 px-3 rounded-lg transition-all duration-200 border-l-4 capitalize",
              activeCategory === category 
                ? "bg-accent/10 border-accent text-primary font-bold shadow-sm" 
                : "border-transparent text-gray-500 hover:text-primary hover:bg-stone-100"
            )}
          >
            {category}
          </Link>
        ))}
      </div>
    </div>
  );
}
