export const ProductCategory = {
  FOOD: "food",
  CLOTHES: "clothes",
  ELECTRONICS: "electronics",
} as const;

export type ProductCategory =
  (typeof ProductCategory)[keyof typeof ProductCategory];

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: ProductCategory | string;
}
