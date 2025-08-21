import * as React from "react";
import { cn } from "../lib";
import { NavButton } from "./nav-button";

interface CategoryCardProps {
  name: string;
  desc: string;
  icon: React.ReactNode;
  to: string;
  className?: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  name,
  desc,
  to,
  icon,
  className,
}) => {
  return (
    <article
      className={cn(
        "w-[250px] rounded-2xl border border-gray-300 p-4 text-center",
        "bg-white transition-shadow hover:shadow-md",
        className,
      )}
    >
      <div
        className="mx-auto my-3 flex size-16 items-center justify-center rounded-2xl bg-gray-100"
        aria-hidden="true"
      >
        <span className="pointer-events-none select-none">{icon}</span>
      </div>

      <h3 className="text-xl font-semibold">{name}</h3>

      <p className="mt-1 text-sm text-gray-500">
        Широкий выбор товаров в категории {desc}
      </p>

      <NavButton
        to={to}
        className="bg-black text-white hover:bg-gray-700 w-full my-4"
      >
        Перейти к покупкам
      </NavButton>
    </article>
  );
};
