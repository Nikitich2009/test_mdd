import { usePaginationInfo } from "../../hooks";

interface ProductsCounterProps {
  page: number;
  limit: number;
  total: number;
  itemsCount: number;
}

export function ProductsCounter({ page, limit, total, itemsCount }: ProductsCounterProps) {
  const { displayText } = usePaginationInfo({ page, limit, total, itemsCount });
  
  return (
    <div className="text-sm text-gray-600">
      {displayText}
    </div>
  );
}