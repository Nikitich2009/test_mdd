import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../types/products.ts";
import type { SortKey } from "./catalogSlice.ts";

export interface ProductsQuery {
  page: number;
  limit: number;
  categories: string[];
  sort: SortKey;
}

export interface ProductsResponse {
  items: Product[];
  total: number;
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
  }),
  tagTypes: ["Products"],
  endpoints: (build) => ({
    getProducts: build.query<ProductsResponse, ProductsQuery>({
      // Отключаем кеширование для отладки пагинации
      keepUnusedDataFor: 0,
      providesTags: (_result, _error, arg) => [
        { type: "Products", id: JSON.stringify(arg) },
      ],
      query: (params) => {
        // Формируем query параметры для бэкенда
        const queryParams: Record<string, string> = {
          page: params.page.toString(),
          limit: params.limit.toString(),
          sort: params.sort,
        };

        // Добавляем категории если они есть
        if (params.categories.length > 0) {
          queryParams.categories = params.categories.join(',');
        }


        return {
          url: '/products',
          params: queryParams,
        };
      },
      transformResponse: (response: Product[], meta) => {
        // Получаем общее количество из заголовка X-Total-Count
        const totalCount = meta?.response?.headers.get('x-total-count');
        const total = totalCount ? parseInt(totalCount, 10) : response.length;

        return {
          items: response,
          total,
        };
      },
    }),
  }),
});

export const { useGetProductsQuery } = api;
