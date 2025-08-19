import { useMemo } from "react";

interface UsePaginationParams {
  page: number;
  limit: number;
  total: number;
}

export const usePagination = ({ page, limit, total }: UsePaginationParams) => {
  const pages = Math.max(1, Math.ceil(total / limit));
  
  const handlePageChange = (targetPage: number, onPageChange: (page: number) => void) => {
    const clampedPage = Math.min(Math.max(1, targetPage), pages);
    onPageChange(clampedPage);
  };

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

  return {
    pages,
    visiblePages,
    showFirstEllipsis,
    showLastEllipsis,
    handlePageChange,
  };
};