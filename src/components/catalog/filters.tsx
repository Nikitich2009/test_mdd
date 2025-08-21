import { CategoryFilters } from "./category-filters";
import { SortSelect } from "./sort-select";
import { LimitSelect } from "./limit-select";
import { CATEGORY_OPTIONS } from "../../constants";
import type { SortKey } from "../../store";

interface FiltersProps {
  categories: string[];
  onCategoriesChange: (categories: string[]) => void;
  sort: SortKey;
  onSortChange: (sort: SortKey) => void;
  limit: number;
  onLimitChange: (limit: number) => void;
  showCategoryFilters?: boolean;
}

export function Filters({ categories, onCategoriesChange, sort, onSortChange, limit, onLimitChange, showCategoryFilters = true }: FiltersProps) {
  return (
    <div className="mb-6 rounded-2xl border border-gray-300 p-5">
      <h3 className="mb-3 font-semibold text-xl">Фильтры</h3>
      <div className="flex flex-col gap-6">
        {showCategoryFilters && (
          <div>
            <h3 className="mb-3 font-semibold">Категории</h3>
            <CategoryFilters
              options={CATEGORY_OPTIONS}
              value={categories}
              onChange={onCategoriesChange}
            />
          </div>
        )}
        
        <div>
          <h3 className="mb-3 font-semibold">Сортировка</h3>
          <SortSelect value={sort} onChange={onSortChange} />
        </div>
        
        <div>
          <h3 className="mb-3 font-semibold">Товаров на странице</h3>
          <LimitSelect value={limit} onChange={onLimitChange} />
        </div>
      </div>
    </div>
  );
}