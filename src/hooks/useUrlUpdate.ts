import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { type SortKey } from "../store";

interface UseUrlUpdateParams {
  page: number;
  limit: number;
  sort: SortKey;
  categories: string[];
  routeCategory?: string;
}

export const useUrlUpdate = ({ 
  page, 
  limit, 
  sort, 
  categories, 
  routeCategory 
}: UseUrlUpdateParams) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Обновление URL при изменении состояния
  useEffect(() => {
    const currentPage = parseInt(searchParams.get("page") || "1");
    const currentLimit = parseInt(searchParams.get("limit") || "12");
    const currentSort = (searchParams.get("sort") || "name_asc") as SortKey;
    const currentCategories = searchParams.getAll("category");

    const needsUpdate =
      page !== currentPage ||
      limit !== currentLimit ||
      sort !== currentSort ||
      (!routeCategory &&
        JSON.stringify([...categories].sort()) !==
          JSON.stringify([...currentCategories].sort()));

    if (needsUpdate) {
      const newParams = new URLSearchParams(searchParams);

      newParams.set("page", page.toString());
      newParams.set("limit", limit.toString());
      newParams.set("sort", sort);

      newParams.delete("category");

      if (!routeCategory) {
        categories.forEach((cat) => newParams.append("category", cat));
      }

      setSearchParams(newParams, { replace: true });
    }
  }, [page, limit, sort, categories, routeCategory, searchParams, setSearchParams]);
};