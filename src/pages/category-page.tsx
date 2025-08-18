import React from "react";
import { Package, Shirt, Smartphone } from "lucide-react";
import { CategoryCard, Container } from "../components";

export const CategoryPage: React.FC = () => {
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
            to="/products/food"
            desc="еда"
            name="Еда"
            icon={<Package className="size-9" />}
          />
          <CategoryCard
            to="/products/clothes"
            desc="одежда"
            name="Одежда"
            icon={<Shirt className="size-9" />}
          />
          <CategoryCard
            to="/products/electronics"
            desc="электроника"
            name="Электроника"
            icon={<Smartphone className="size-9" />}
          />
        </div>
      </section>
    </Container>
  );
};
