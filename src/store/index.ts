import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api";
import catalog from "./catalogSlice";
import cart from "./cartSlice";

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    catalog,
    cart,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export * from "./hooks";
export * from "./api";
export * from "./catalogSlice";
export * from "./cartSlice";