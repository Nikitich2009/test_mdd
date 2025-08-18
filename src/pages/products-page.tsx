import { useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
  useGetProductsQuery,
  setCategories,
  setLimit,
  setPage,
  setSort,
  setQuery,
  type SortKey,
} from "../store";
import { Filters, ProductCard, PaginationSection } from "../components/catalog";
import { Container } from "../components";
import { ProductGridSkeleton, FiltersSkeleton, ErrorMessage } from "../components/ui";
import { CATEGORY_NAMES } from "../constants";

export function ProductsPage() {
  const dispatch = useAppDispatch();
  const route = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const { page, limit, categories, sort, q } = useAppSelector((s) => s.catalog);
  
  // Функция для генерации названия категорий
  const getCategoryTitle = () => {
    // Определяем активные категории (из роута или фильтров)
    const activeCategories = route.category ? [route.category] : categories;
    
    // Если выбраны категории
    if (activeCategories && activeCategories.length > 0) {
      const categoryLabels = activeCategories
        .filter(cat => cat) // Убираем пустые значения
        .map(cat => CATEGORY_NAMES[cat as keyof typeof CATEGORY_NAMES] || cat)
        .join(" и ");
      
      if (categoryLabels && activeCategories.length === 1) {
        return `Категория: ${categoryLabels}`;
      } else if (categoryLabels) {
        return `Категории: ${categoryLabels}`;
      }
    }
    
    // По умолчанию
    return "Все товары";
  };
  // Определяем активные категории для API запроса
  const activeCategories = route.category ? [route.category] : categories;
  
  const { data, isLoading, isFetching, error } = useGetProductsQuery({
    page,
    limit,
    categories: activeCategories,
    sort,
    q,
  });

  // Загрузка состояния из URL при первом рендере
  useEffect(() => {
    const urlPage = parseInt(searchParams.get("page") || "1");
    const urlLimit = parseInt(searchParams.get("limit") || "12");
    const urlSort = (searchParams.get("sort") || "name_asc") as SortKey;
    const urlQuery = searchParams.get("q") || "";
    const urlCategories = searchParams.getAll("category");

    dispatch(setPage(urlPage));
    dispatch(setLimit(urlLimit));
    dispatch(setSort(urlSort));
    dispatch(setQuery(urlQuery));

    if (route.category) {
      dispatch(setCategories([route.category]));
    } else if (urlCategories.length > 0) {
      dispatch(setCategories(urlCategories));
    } else {
      dispatch(setCategories([]));
    }
  }, [route.category, dispatch]);

  useEffect(() => {
    const currentPage = parseInt(searchParams.get("page") || "1");
    const currentLimit = parseInt(searchParams.get("limit") || "12");
    const currentSort = (searchParams.get("sort") || "name_asc") as SortKey;
    const currentQuery = searchParams.get("q") || "";
    const currentCategories = searchParams.getAll("category");

    const needsUpdate = 
      page !== currentPage ||
      limit !== currentLimit ||
      sort !== currentSort ||
      q !== currentQuery ||
      (!route.category && JSON.stringify([...categories].sort()) !== JSON.stringify([...currentCategories].sort()));

    if (needsUpdate) {
      const newParams = new URLSearchParams(searchParams);
      
      newParams.set("page", page.toString());
      newParams.set("limit", limit.toString());
      newParams.set("sort", sort);
      
      if (q) {
        newParams.set("q", q);
      } else {
        newParams.delete("q");
      }
      
      newParams.delete("category");
      
      if (!route.category) {
        categories.forEach(cat => newParams.append("category", cat));
      }

      setSearchParams(newParams, { replace: true });
    }
  }, [page, limit, sort, q, categories, route.category, setSearchParams]);

  const total = data?.total ?? 0;
  const items = data?.items ?? [];

  if (error) {
    return (
      <Container>
        <section className="py-8">
          <ErrorMessage
            title="Не удалось загрузить товары"
            message="Проверьте подключение к интернету и попробуйте снова"
            onRetry={() => window.location.reload()}
          />
        </section>
      </Container>
    );
  }

  return (
    <Container>
      <section className="py-8">
        <h1 className="mb-1 text-3xl font-bold">
          {getCategoryTitle()}
        </h1>
        <p className="mb-6 text-gray-600">Найдено товаров: {total}</p>

        {isLoading ? (
          <FiltersSkeleton showCategoryFilters={!route.category} />
        ) : (
          <Filters
            categories={categories}
            onCategoriesChange={(next) => dispatch(setCategories(next))}
            sort={sort}
            onSortChange={(v) => dispatch(setSort(v))}
            limit={limit}
            onLimitChange={(l) => dispatch(setLimit(l))}
            showCategoryFilters={!route.category}
          />
        )}

        {isLoading ? (
          <ProductGridSkeleton count={limit} />
        ) : isFetching ? (
          <div className="relative">
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 opacity-50">
              {items.map((p) => (
                <ProductCard key={`${route.category || 'all'}-${p.id}`} product={p} />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-white/80">
              <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg shadow-lg border">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
                <span className="text-sm text-gray-600">Обновление...</span>
              </div>
            </div>
          </div>
        ) : items.length === 0 ? (
          <ErrorMessage
            title="Товары не найдены"
            message="Попробуйте изменить фильтры или поисковый запрос"
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p, index) => (
              <div 
                key={`${route.category || 'all'}-${p.id}`}
                className="animate-fadeIn"
                style={{ 
                  animationDelay: `${index * 50}ms`,
                  animationFillMode: 'both'
                }}
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}

        {!isLoading && !error && items.length > 0 && (
          <PaginationSection
            page={page}
            limit={limit}
            total={total}
            itemsCount={items.length}
            onPageChange={(p) => dispatch(setPage(p))}
          />
        )}
      </section>
    </Container>
  );
}
