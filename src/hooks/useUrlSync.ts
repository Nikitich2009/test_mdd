import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppDispatch } from "../store";
import {
  setPage,
  setLimit,
  setSort,
  setCategories,
  type SortKey,
} from "../store";

export const useUrlSync = (routeCategory?: string) => {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const previousRouteCategory = useRef<string | undefined>(undefined);
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;

    const urlPage = parseInt(searchParams.get("page") || "1");
    const urlLimit = parseInt(searchParams.get("limit") || "12");
    const urlSort = (searchParams.get("sort") || "name_asc") as SortKey;
    const urlCategories = searchParams.getAll("category");

    dispatch(setPage(urlPage));
    dispatch(setLimit(urlLimit));
    dispatch(setSort(urlSort));

    // При первой загрузке устанавливаем категории в зависимости от роута
    if (routeCategory) {
      dispatch(setCategories([routeCategory]));
    } else {
      dispatch(setCategories(urlCategories));
    }

    previousRouteCategory.current = routeCategory;
    isInitialized.current = true;
  }, [routeCategory, dispatch, searchParams]);

  // Обработка смены категории через роуты (только при навигации)
  useEffect(() => {
    if (!isInitialized.current) return;

    const hasRouteCategoryChanged =
      previousRouteCategory.current !== routeCategory;

    if (hasRouteCategoryChanged) {
      if (routeCategory) {
        dispatch(setCategories([routeCategory]));
      } else {
        dispatch(setCategories([]));
      }

      previousRouteCategory.current = routeCategory;
    }
  }, [routeCategory, dispatch]);
};
