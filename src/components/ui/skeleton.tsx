interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div 
      className={`animate-pulse bg-gray-200 rounded ${className}`}
      role="status"
      aria-label="Загрузка..."
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Изображение */}
      <Skeleton className="w-full h-48" />
      
      <div className="p-4 space-y-3">
        {/* Название товара */}
        <Skeleton className="h-4 w-3/4" />
        
        {/* Описание */}
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
        
        {/* Цена */}
        <Skeleton className="h-6 w-1/3" />
        
        {/* Кнопка */}
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function FiltersSkeleton({ showCategoryFilters = true }: { showCategoryFilters?: boolean }) {
  return (
    <div className="mb-6 rounded-2xl border border-gray-300 p-5">
      <Skeleton className="h-6 w-20 mb-3" />
      <div className="flex flex-col gap-6">
        {showCategoryFilters && (
          <div>
            <Skeleton className="h-5 w-24 mb-3" />
            <div className="flex flex-col gap-2">
              {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Skeleton className="w-4 h-4" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div>
          <Skeleton className="h-5 w-24 mb-3" />
          <Skeleton className="h-10 w-48" />
        </div>
        
        <div>
          <Skeleton className="h-5 w-32 mb-3" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  );
}