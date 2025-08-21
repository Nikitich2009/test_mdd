import { X, ShoppingCart } from "lucide-react";
import { useCallback } from "react";
import {
  useAppDispatch,
  useAppSelector,
  setCartOpen,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../../store";
import { CartItemComponent } from "./cart-item";

export const CartSidebar = () => {
  const dispatch = useAppDispatch();
  const { items, isOpen } = useAppSelector((state) => state.cart);

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleUpdateQuantity = useCallback(
    (id: number, quantity: number) => {
      dispatch(updateQuantity({ id, quantity }));
    },
    [dispatch],
  );

  const handleRemove = useCallback(
    (id: number) => {
      dispatch(removeFromCart(id));
    },
    [dispatch],
  );

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    alert("Переход к оплате");
    dispatch(clearCart());
  };

  const handleClose = () => {
    dispatch(setCartOpen(false));
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleClose}
      />

      <div
        className={`fixed right-0 top-0 h-full w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <ShoppingCart size={22} className="text-gray-700" />
            <h2 className="text-xl font-semibold text-gray-900">
              Корзина ({totalItemsCount})
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <ShoppingCart size={56} className="mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-medium mb-2">Корзина пуста</h3>
              <p className="text-sm">Добавьте товары для начала покупок</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {items.map((item) => (
                <CartItemComponent
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4 bg-gray-50">
            <div className="flex justify-between items-center text-xl font-bold">
              <span className="text-gray-900">Итого:</span>
              <span className="text-gray-900">{total} ₽</span>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleCheckout}
                className="w-full bg-black text-white py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                type="button"
              >
                Перейти к оплате
              </button>
              <button
                onClick={handleClearCart}
                className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                type="button"
              >
                Очистить корзину
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
