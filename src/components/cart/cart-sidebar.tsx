import { memo, useCallback } from "react";
import { X, ShoppingCart, Trash2, Minus, Plus } from "lucide-react";
import {
  useAppDispatch,
  useAppSelector,
  setCartOpen,
  removeFromCart,
  updateQuantity,
  clearCart,
  type CartItem,
} from "../../store";

interface CartItemComponentProps {
  readonly item: CartItem;
  readonly onUpdateQuantity: (id: number, quantity: number) => void;
  readonly onRemove: (id: number) => void;
}

const CartItemComponent = memo<CartItemComponentProps>(({
  item,
  onUpdateQuantity,
  onRemove,
}) => {
  const handleDecrease = useCallback(() => {
    onUpdateQuantity(item.product.id, item.quantity - 1);
  }, [item.product.id, item.quantity, onUpdateQuantity]);

  const handleIncrease = useCallback(() => {
    onUpdateQuantity(item.product.id, item.quantity + 1);
  }, [item.product.id, item.quantity, onUpdateQuantity]);

  const handleQuantityChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateQuantity(item.product.id, Number(e.target.value));
  }, [item.product.id, onUpdateQuantity]);

  const handleRemove = useCallback(() => {
    onRemove(item.product.id);
  }, [item.product.id, onRemove]);

  return (
    <div className="flex items-center gap-3 p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-14 h-14 object-cover rounded-lg shadow-sm"
      />
      <div className="flex-1">
        <h4 className="font-medium text-sm text-gray-900">{item.product.name}</h4>
        <p className="text-gray-600 text-sm mt-1">{item.product.price} ₽</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={handleDecrease}
          className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          type="button"
        >
          <Minus size={12} />
        </button>
        <input
          type="number"
          value={item.quantity}
          onChange={handleQuantityChange}
          className="w-12 text-center border border-gray-300 rounded px-1 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
          min="1"
        />
        <button
          onClick={handleIncrease}
          className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          type="button"
        >
          <Plus size={12} />
        </button>
      </div>
      <button
        onClick={handleRemove}
        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        type="button"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
});

export const CartSidebar = memo(() => {
  const dispatch = useAppDispatch();
  const { items, isOpen } = useAppSelector((state) => state.cart);

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  
  const totalItemsCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleUpdateQuantity = useCallback((id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  }, [dispatch]);

  const handleRemove = useCallback((id: number) => {
    dispatch(removeFromCart(id));
  }, [dispatch]);

  const handleClearCart = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  const handleCheckout = useCallback(() => {
    alert("Переход к оплате");
    dispatch(clearCart());
  }, [dispatch]);

  const handleClose = useCallback(() => {
    dispatch(setCartOpen(false));
  }, [dispatch]);

  return (
    <>
      <div
        className={`fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleClose}
      />
      
      <div className={`fixed right-0 top-0 h-full w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <ShoppingCart size={22} className="text-gray-700" />
            <h2 className="text-xl font-semibold text-gray-900">Корзина ({totalItemsCount})</h2>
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
});

CartSidebar.displayName = "CartSidebar";