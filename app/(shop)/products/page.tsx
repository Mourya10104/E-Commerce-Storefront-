import { getProducts, getCategories } from "@/lib/products";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { ProductCardSkeleton } from "@/components/shop/ProductCard";
import { Suspense } from "react";
import CategoryFilter from "./CategoryFilter";
import SortDropdown from "./SortDropdown";
import PriceFilter from "./PriceFilter";

export const revalidate = 60;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; sort?: string; min?: string; max?: string };
}) {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  let filteredProducts = [...products];

  // Calculate price range for the filter
  const allPrices = products.map(p => p.price);
  const minAvailable = Math.floor(Math.min(...allPrices));
  const maxAvailable = Math.ceil(Math.max(...allPrices));

  if (searchParams.category) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === searchParams.category
    );
  }

  if (searchParams.min) {
    filteredProducts = filteredProducts.filter(
      (p) => p.price >= Number(searchParams.min)
    );
  }

  if (searchParams.max) {
    filteredProducts = filteredProducts.filter(
      (p) => p.price <= Number(searchParams.max)
    );
  }

  if (searchParams.sort === "price_asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (searchParams.sort === "price_desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (searchParams.sort === "popularity") {
    filteredProducts.sort((a, b) => b.rating.count - a.rating.count);
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-72 flex-shrink-0 space-y-8">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-stone-100 dark:border-gray-800">
            <CategoryFilter categories={categories} activeCategory={searchParams.category} />
            <Suspense fallback={<div className="h-40 w-full bg-stone-100 animate-shimmer rounded-2xl mt-8" />}>
              <PriceFilter minPrice={minAvailable} maxPrice={maxAvailable} />
            </Suspense>
          </div>
        </aside>

        <main className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-black text-primary dark:text-gray-100 mb-2 logo">
                {searchParams.category ? (
                  <span className="capitalize">{searchParams.category}</span>
                ) : (
                  "The Collection"
                )}
              </h1>
              <p className="text-sm font-bold text-gray-400 tracking-tight">
                Showing {filteredProducts.length} premium pieces
              </p>
            </div>
            <Suspense fallback={<div className="h-11 w-40 bg-stone-100 animate-shimmer rounded-full" />}>
              <SortDropdown currentSort={searchParams.sort} />
            </Suspense>
          </div>

          <ErrorBoundary fallback={<div className="p-8 text-center text-red-500">Failed to load products — try refreshing</div>}>
            <Suspense fallback={<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">{Array.from({ length: 9 }).map((_, i) => <ProductCardSkeleton key={i} />)}</div>}>
              <ProductGrid products={filteredProducts} />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
