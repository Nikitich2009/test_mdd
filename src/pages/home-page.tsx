import React from "react";
import { Package, Shirt, Smartphone } from "lucide-react";
import { CategoryCard, Container } from "../components";
import { CATEGORY_ROUTES, CATEGORY_NAMES } from "../constants/categories";

export const HomePage: React.FC = () => {
  return (
    <Container>
      <section className="flex flex-col items-center gap-4">
        <p className="font-bold text-4xl mt-12">
          Добро пожаловать в наш магазин
        </p>
        <p className="text-xl text-gray-500 mb-12">
          Выберите категорию товаров для покупок
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <CategoryCard
            to={CATEGORY_ROUTES.FOOD}
            desc="еда"
            name={CATEGORY_NAMES.FOOD}
            icon={<Package className="size-9" />}
          />
          <CategoryCard
            to={CATEGORY_ROUTES.CLOTHES}
            desc="одежда"
            name={CATEGORY_NAMES.CLOTHES}
            icon={<Shirt className="size-9" />}
          />
          <CategoryCard
            to={CATEGORY_ROUTES.ELECTRONICS}
            desc="электроника"
            name={CATEGORY_NAMES.ELECTRONICS}
            icon={<Smartphone className="size-9" />}
          />
        </div>
      </section>
    </Container>
  );
};
