import { memo, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

interface PaginationProps {
  readonly page: number;
  readonly limit: number;
  readonly total: number;
  readonly onPageChange: (page: number) => void;
}

export const Pagination = memo<PaginationProps>(({
  page,
  limit,
  total,
  onPageChange,
}) => {
  const pages = Math.max(1, Math.ceil(total / limit));
  
  const handlePageChange = useCallback((targetPage: number) => {
    const clampedPage = Math.min(Math.max(1, targetPage), pages);
    onPageChange(clampedPage);
  }, [onPageChange, pages]);

  const visiblePages = useMemo(() => {
    const delta = typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : 2;
    const start = Math.max(1, page - delta);
    const end = Math.min(pages, page + delta);
    
    const result = [];
    for (let i = start; i <= end; i++) {
      result.push(i);
    }
    return result;
  }, [page, pages]);

  const showFirstEllipsis = visiblePages[0] > 2;
  const showLastEllipsis = visiblePages[visiblePages.length - 1] < pages - 1;

  return (
    <nav aria-label="Пагинация" className="flex items-center justify-center">
      <div className="flex items-center gap-1 flex-wrap sm:flex-nowrap">
        <button
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
          onClick={() => handlePageChange(1)}
          disabled={page === 1}
          aria-label="Первая страница"
          type="button"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        <button
          className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          aria-label="Предыдущая страница"
          type="button"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {visiblePages[0] > 1 && (
          <>
            <button
              className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
              onClick={() => handlePageChange(1)}
              type="button"
            >
              1
            </button>
            {showFirstEllipsis && (
              <span className="inline-flex items-center justify-center w-10 h-10 text-sm text-gray-500">
                …
              </span>
            )}
          </>
        )}

        {visiblePages.map((p) => (
          <button
            key={p}
            className={`inline-flex items-center justify-center w-10 h-10 text-sm font-medium rounded-lg transition-colors ${
              p === page
                ? "bg-gray-900 text-white border border-gray-900 hover:bg-gray-800 hover:border-gray-800"
                : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            }`}
            onClick={() => handlePageChange(p)}
            aria-current={p === page ? "page" : undefined}
            type="button"
          >
            {p}
          </button>
        ))}

        {visiblePages[visiblePages.length - 1] < pages && (
          <>
            {showLastEllipsis && (
              <span className="inline-flex items-center justify-center w-10 h-10 text-sm text-gray-500">
                …
              </span>
            )}
            <button
              className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
              onClick={() => handlePageChange(pages)}
              type="button"
            >
              {pages}
            </button>
          </>
        )}

        <button
          className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
          onClick={() => handlePageChange(page + 1)}
          disabled={page === pages}
          aria-label="Следующая страница"
          type="button"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
          onClick={() => handlePageChange(pages)}
          disabled={page === pages}
          aria-label="Последняя страница"
          type="button"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
});

Pagination.displayName = "Pagination";
