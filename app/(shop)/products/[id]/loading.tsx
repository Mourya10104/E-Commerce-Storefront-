export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse">
      <div className="h-6 w-32 bg-gray-100 dark:bg-gray-900 rounded mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square rounded-xl bg-gray-100 dark:bg-gray-900" />
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="h-4 w-24 bg-gray-100 dark:bg-gray-900 rounded" />
            <div className="h-10 w-full bg-gray-100 dark:bg-gray-900 rounded" />
            <div className="h-6 w-48 bg-gray-100 dark:bg-gray-900 rounded" />
          </div>
          <div className="h-12 w-32 bg-gray-100 dark:bg-gray-900 rounded" />
          <div className="space-y-4">
            <div className="h-4 w-full bg-gray-100 dark:bg-gray-900 rounded" />
            <div className="h-4 w-full bg-gray-100 dark:bg-gray-900 rounded" />
            <div className="h-4 w-2/3 bg-gray-100 dark:bg-gray-900 rounded" />
          </div>
          <div className="h-14 w-full bg-gray-100 dark:bg-gray-900 rounded" />
        </div>
      </div>
    </div>
  );
}
