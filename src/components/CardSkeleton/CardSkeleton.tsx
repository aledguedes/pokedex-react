export function CardSkeleton() {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm animate-pulse">
      <div className="flex justify-between mb-space-md">
        <div className="h-4 w-10 bg-gray-200 rounded" />
        <div className="h-5 w-5 bg-gray-200 rounded-full" />
      </div>

      <div className="bg-surface-container-low rounded-xl p-space-md mb-space-md aspect-square flex items-center justify-center">
        <div className="w-4/5 h-4/5 bg-gray-200 rounded-xl" />
      </div>

      <div className="flex flex-col gap-space-sm">
        <div className="h-5 w-2/3 bg-gray-200 rounded" />

        <div className="flex gap-space-xs">
          <div className="h-6 w-16 bg-gray-200 rounded-full" />
          <div className="h-6 w-16 bg-gray-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}
