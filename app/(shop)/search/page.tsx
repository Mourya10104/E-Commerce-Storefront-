"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import { getProducts } from "@/lib/products";
import { Product } from "@/types";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Input } from "@/components/ui/Input";
import { Search as SearchIcon, X } from "lucide-react";
import { ProductCardSkeleton } from "@/components/shop/ProductCard";

import { Suspense } from "react";

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(query);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Debounce search update to URL
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchTerm) {
        params.set("q", searchTerm);
      } else {
        params.delete("q");
      }
      router.replace(`/search?${params.toString()}`, { scroll: false });
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm, searchParams, router]);

  const filteredProducts = useMemo(() => {
    if (!query) return products;
    return products.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, query]);

  return (
    <>
      <div className="max-w-2xl mx-auto mb-16">
        <h1 className="text-5xl font-black mb-10 text-center text-primary logo">Discover.</h1>
        <div className="relative group">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400 group-focus-within:text-accent transition-colors" />
          <Input
            className="pl-14 pr-14 h-16 text-xl rounded-2xl border-transparent bg-white shadow-xl focus-visible:ring-offset-0 focus-visible:ring-accent/50 placeholder:text-gray-300 font-bold tracking-tight"
            placeholder="What are you looking for?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-stone-100 dark:hover:bg-gray-800 rounded-full transition-all"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-primary" />
            </button>
          )}
        </div>
        {query && (
          <p className="mt-6 text-sm text-gray-400 text-center animate-in fade-in slide-in-from-top-2 tracking-widest uppercase font-black">
            Results for <span className="text-accent">&quot;{query}&quot;</span>
          </p>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<div className="text-center p-12">Loading search...</div>}>
        <SearchContent />
      </Suspense>
    </div>
  );
}
