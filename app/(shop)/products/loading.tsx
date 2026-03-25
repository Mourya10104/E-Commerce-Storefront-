import { ProductCardSkeleton } from "@/components/shop/ProductCard";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="h-8 w-32 bg-gray-100 dark:bg-gray-900 rounded mb-4 animate-pulse" />
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-10 w-full bg-gray-100 dark:bg-gray-900 rounded animate-pulse" />
            ))}
          </div>
        </aside>
        <main className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <div className="h-8 w-48 bg-gray-100 dark:bg-gray-900 rounded animate-pulse" />
            <div className="h-10 w-32 bg-gray-100 dark:bg-gray-900 rounded animate-pulse" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
