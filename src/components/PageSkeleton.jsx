export default function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-6" role="status" aria-label="Loading page">
      <div className="h-10 w-48 rounded-lg bg-gray-200 dark:bg-gray-800" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-28 rounded-xl border border-gray-100 bg-gray-100 dark:border-gray-800 dark:bg-gray-800/60"
          />
        ))}
      </div>
      <div className="h-72 rounded-2xl bg-gray-100 dark:bg-gray-800/60" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
