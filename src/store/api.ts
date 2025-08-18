import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../types/products.ts";
import type { SortKey } from "./catalogSlice.ts";

export interface ProductsQuery {
  page: number;
  limit: number;
  categories: string[];
  sort: SortKey;
  q?: string;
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
  endpoints: (build) => ({
    getProducts: build.query<ProductsResponse, ProductsQuery>({
      query: () => {
        return { url: `/products` };
      },
      transformResponse: (resp: Product[], _meta, arg) => {
        let allItems = [...resp];
        
        if (arg.categories.length > 0) {
          allItems = allItems.filter(item => arg.categories.includes(item.category));
        }
        
        if (arg.q?.trim()) {
          const query = arg.q.trim().toLowerCase();
          allItems = allItems.filter(item => 
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
          );
        }
        
        const totalCount = allItems.length;
        
        switch (arg.sort) {
          case "name_asc":
            allItems.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
            break;
          case "name_desc":
            allItems.sort((a, b) => b.name.localeCompare(a.name, 'ru'));
            break;
          case "price_asc":
            allItems.sort((a, b) => a.price - b.price);
            break;
          case "price_desc":
            allItems.sort((a, b) => b.price - a.price);
            break;
        }
        
        const startIndex = (arg.page - 1) * arg.limit;
        const endIndex = startIndex + arg.limit;
        const items = allItems.slice(startIndex, endIndex);
        
        return {
          items,
          total: totalCount,
        };
      },
    }),
  }),
});

export const { useGetProductsQuery } = api;
