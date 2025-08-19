import { memo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { usePagination } from "../../hooks";

interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
}

export const Pagination = memo<PaginationProps>(
  ({ page, limit, total, onPageChange }) => {
    const {
      pages,
      visiblePages,
      showFirstEllipsis,
      showLastEllipsis,
      handlePageChange,
    } = usePagination({ page, limit, total });

    return (
      <nav aria-label="Пагинация" className="flex items-center justify-center">
        <div className="flex items-center gap-1 flex-wrap sm:flex-nowrap">
          <button
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            onClick={() => handlePageChange(1, onPageChange)}
            disabled={page === 1}
            aria-label="Первая страница"
            type="button"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>

          <button
            className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            onClick={() => handlePageChange(page - 1, onPageChange)}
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
                onClick={() => handlePageChange(1, onPageChange)}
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
              onClick={() => handlePageChange(p, onPageChange)}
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
                onClick={() => handlePageChange(pages, onPageChange)}
                type="button"
              >
                {pages}
              </button>
            </>
          )}

          <button
            className="inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            onClick={() => handlePageChange(page + 1, onPageChange)}
            disabled={page === pages}
            aria-label="Следующая страница"
            type="button"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-sm font-medium border border-gray-300 rounded-lg bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            onClick={() => handlePageChange(pages, onPageChange)}
            disabled={page === pages}
            aria-label="Последняя страница"
            type="button"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </nav>
    );
  },
);

Pagination.displayName = "Pagination";
