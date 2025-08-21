import { ProductsCounter } from "./products-counter";
import { Pagination } from "./pagination";

interface PaginationSectionProps {
  page: number;
  limit: number;
  total: number;
  itemsCount: number;
  onPageChange: (page: number) => void;
}

export function PaginationSection({
  page,
  limit,
  total,
  itemsCount,
  onPageChange,
}: PaginationSectionProps) {
  return (
    <div className="mt-8 flex items-center justify-between">
      <ProductsCounter 
        page={page}
        limit={limit}
        total={total}
        itemsCount={itemsCount}
      />

      <Pagination
        page={page}
        limit={limit}
        total={total}
        onPageChange={onPageChange}
      />
    </div>
  );
}