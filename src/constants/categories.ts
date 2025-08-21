export const CATEGORY_ROUTES = {
  ALL: '/products',
  FOOD: '/products/food',
  CLOTHES: '/products/clothes',
  ELECTRONICS: '/products/electronics',
} as const;

export const CATEGORY_NAMES = {
  ALL: 'Все товары',
  FOOD: 'Еда',
  CLOTHES: 'Одежда',
  ELECTRONICS: 'Электроника',
} as const;

export const NAVIGATION_CATEGORIES = [
  { label: CATEGORY_NAMES.ALL, to: CATEGORY_ROUTES.ALL },
  { label: CATEGORY_NAMES.FOOD, to: CATEGORY_ROUTES.FOOD },
  { label: CATEGORY_NAMES.CLOTHES, to: CATEGORY_ROUTES.CLOTHES },
  { label: CATEGORY_NAMES.ELECTRONICS, to: CATEGORY_ROUTES.ELECTRONICS },
] as const;