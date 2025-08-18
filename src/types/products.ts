export const ProductCategory = {
  FOOD: "food",
  CLOTHES: "clothes",
  ELECTRONICS: "electronics",
} as const;

export type ProductCategory = typeof ProductCategory[keyof typeof ProductCategory];

export interface Product {
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly image: string;
  readonly category: ProductCategory | string;
}
