import { useAppSelector, useGetProductsQuery } from "../store";

export const useProducts = (routeCategory?: string) => {
  const { page, limit, categories, sort } = useAppSelector((s) => s.catalog);

  const activeCategories = routeCategory ? [routeCategory] : categories;

  const { data, isLoading, isFetching, error } = useGetProductsQuery({
    page,
    limit,
    categories: activeCategories,
    sort,
  });

  const total = data?.total ?? 0;
  const items = data?.items ?? [];

  return {
    items,
    total,
    isLoading,
    isFetching,
    error,
    activeCategories,
  };
};
