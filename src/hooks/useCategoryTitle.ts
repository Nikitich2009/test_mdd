import { CATEGORY_NAMES } from "../constants";

export const useCategoryTitle = (categories: string[], routeCategory?: string) => {
  const getCategoryTitle = () => {
    const activeCategories = routeCategory ? [routeCategory] : categories;

    if (activeCategories && activeCategories.length > 0) {
      const categoryLabels = activeCategories
        .filter((cat) => cat)
        .map((cat) => CATEGORY_NAMES[cat as keyof typeof CATEGORY_NAMES] || cat)
        .join(" и ");

      if (categoryLabels && activeCategories.length === 1) {
        return `Категория: ${categoryLabels}`;
      } else if (categoryLabels) {
        return `Категории: ${categoryLabels}`;
      }
    }

    return "Все товары";
  };

  return getCategoryTitle();
};