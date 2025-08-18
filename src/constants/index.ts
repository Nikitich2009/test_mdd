export const CATEGORY_NAMES = {
  food: "Еда",
  clothes: "Одежда",
  electronics: "Электроника",
} as const;

export const CATEGORY_OPTIONS = [
  { value: "food", label: "Еда" },
  { value: "clothes", label: "Одежда" },
  { value: "electronics", label: "Электроника" },
] as const;

export const PAGINATION_LIMITS = [12, 24, 36] as const;
