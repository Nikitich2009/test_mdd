import { useState, useCallback, memo } from "react";
import { House, ShoppingCart, Menu, X } from "lucide-react";
import { Container } from "./сontainer";
import { NavButton } from "./nav-button";
import { Button } from "./ui";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector, toggleCart } from "../store";

interface NavigationCategory {
  readonly label: string;
  readonly to: string;
}

const CATEGORIES: readonly NavigationCategory[] = [
  { label: "Все товары", to: "/products" },
  { label: "Еда", to: "/products/food" },
  { label: "Одежда", to: "/products/clothes" },
  { label: "Электроника", to: "/products/electronics" },
] as const;

export const Header = memo(() => {
  const dispatch = useAppDispatch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartItemsCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  const handleToggleCart = useCallback(() => {
    dispatch(toggleCart());
  }, [dispatch]);

  const handleToggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const handleCloseMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <header className="border-b border-gray-300 bg-white/80 backdrop-blur-md sticky top-0 z-30">
      <Container>
        <nav className="flex items-center justify-between py-4 md:py-7">
          <h2 className="text-xl md:text-2xl font-bold">
            <Link to="/" className="hover:text-gray-700 transition-colors">
              Интернет-магазин
            </Link>
          </h2>

          <div className="hidden lg:flex items-center gap-3">
            <NavButton to="/" leftIcon={<House className="w-4 h-4" />}>
              Главная
            </NavButton>

            {CATEGORIES.map((category) => (
              <NavButton key={category.to} to={category.to}>
                {category.label}
              </NavButton>
            ))}

            <Button
              className="border border-gray-300 relative"
              leftIcon={<ShoppingCart className="w-4 h-4" />}
              onClick={handleToggleCart}
              type="button"
            >
              Корзина
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Button>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <Button
              className="border border-gray-300 relative"
              leftIcon={<ShoppingCart className="w-4 h-4" />}
              onClick={handleToggleCart}
              type="button"
            >
              <span className="hidden sm:inline">Корзина</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Button>

            <button
              onClick={handleToggleMobileMenu}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Открыть меню"
              type="button"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={handleCloseMobileMenu}
              >
                <House className="w-4 h-4" />
                Главная
              </Link>

              {CATEGORIES.map((category) => (
                <Link
                  key={category.to}
                  to={category.to}
                  className="px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={handleCloseMobileMenu}
                >
                  {category.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </header>
  );
});
