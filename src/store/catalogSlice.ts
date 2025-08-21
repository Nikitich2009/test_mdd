import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SortKey = "name_asc" | "name_desc" | "price_asc" | "price_desc";

export type CatalogState = {
  page: number;
  limit: number;
  categories: string[];
  sort: SortKey;
};

const initialState: CatalogState = {
  page: 1,
  limit: 12,
  categories: [],
  sort: "name_asc",
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    setPage: (s, a: PayloadAction<number>) => {
      s.page = a.payload;
    },
    setLimit: (s, a: PayloadAction<number>) => {
      s.limit = a.payload;
      s.page = 1;
    },
    toggleCategory: (s, a: PayloadAction<string>) => {
      const i = s.categories.indexOf(a.payload);
      if (i >= 0) s.categories.splice(i, 1);
      else s.categories.push(a.payload);
      s.page = 1;
    },
    setCategories: (s, a: PayloadAction<string[]>) => {
      s.categories = a.payload;
      s.page = 1;
    },
    setSort: (s, a: PayloadAction<SortKey>) => {
      s.sort = a.payload;
      s.page = 1;
    },
    resetFilters: () => initialState,
  },
});

export const { setPage, setLimit, setCategories, setSort } =
  catalogSlice.actions;

export default catalogSlice.reducer;
