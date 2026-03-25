export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse">
      <div className="h-10 w-48 bg-gray-100 dark:bg-gray-900 rounded mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-24 w-full bg-gray-100 dark:bg-gray-900 rounded" />
            ))}
          </div>
        </div>
        <div className="h-[400px] bg-gray-100 dark:bg-gray-900 rounded-xl" />
      </div>
    </div>
  );
}
