import { useParams } from "react-router-dom";
import { useCallback } from "react";
import {
  useAppDispatch,
  useAppSelector,
  setCategories,
  setLimit,
  setPage,
  setSort,
} from "../store";
import { Filters, ProductCard, PaginationSection } from "../components/catalog";
import { Container } from "../components";
import {
  ProductGridSkeleton,
  FiltersSkeleton,
  ErrorMessage,
} from "../components/ui";
import {
  useCategoryTitle,
  useUrlSync,
  useUrlUpdate,
  useProducts,
} from "../hooks";

export function ProductsPage() {
  const dispatch = useAppDispatch();
  const route = useParams<{ category?: string }>();
  const { page, limit, categories, sort } = useAppSelector((s) => s.catalog);

  useUrlSync(route.category);
  useUrlUpdate({
    page,
    limit,
    sort,
    categories,
    routeCategory: route.category,
  });

  const { items, total, isLoading, isFetching, error } = useProducts(
    route.category,
  );
  const categoryTitle = useCategoryTitle(categories, route.category);

  const handlePageChange = useCallback((p: number) => {
    dispatch(setPage(p));
  }, [dispatch]);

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
        <h1 className="mb-1 text-3xl font-bold">{categoryTitle}</h1>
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
                <ProductCard
                  key={`${route.category || "all"}-${p.id}`}
                  product={p}
                />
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
            message="Попробуйте изменить фильтры"
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p, index) => (
              <div
                key={`${route.category || "all"}-${p.id}`}
                className="animate-fadeIn"
                style={{
                  animationDelay: `${index * 50}ms`,
                  animationFillMode: "both",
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
            onPageChange={handlePageChange}
          />
        )}
      </section>
    </Container>
  );
}
