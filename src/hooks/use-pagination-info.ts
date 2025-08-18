interface UsePaginationInfoProps {
  page: number;
  limit: number;
  total: number;
  itemsCount: number;
}

export function usePaginationInfo({ page, limit, total, itemsCount }: UsePaginationInfoProps) {
  const startIndex = (page - 1) * limit + 1;
  const endIndex = (page - 1) * limit + itemsCount;
  
  return {
    startIndex,
    endIndex,
    hasItems: total > 0,
    displayText: total > 0 
      ? `Показано ${startIndex}–${endIndex} из ${total} товаров`
      : "Показано 0 товаров"
  };
}