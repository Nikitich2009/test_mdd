import { memo } from "react";
import { Trash2, Minus, Plus } from "lucide-react";
import type { CartItem } from "../../store";

interface CartItemComponentProps {
  item: CartItem;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export const CartItemComponent = memo<CartItemComponentProps>(
  ({ item, onUpdateQuantity, onRemove }) => {

    return (
      <div className="flex items-center gap-3 p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="w-14 h-14 object-cover rounded-lg shadow-sm"
        />
        <div className="flex-1">
          <h4 className="font-medium text-sm text-gray-900">
            {item.product.name}
          </h4>
          <p className="text-gray-600 text-sm mt-1">{item.product.price} ₽</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
            type="button"
          >
            <Minus size={12} />
          </button>
          <input
            type="number"
            value={item.quantity}
            onChange={(e) => onUpdateQuantity(item.product.id, Number(e.target.value))}
            className="w-12 text-center border border-gray-300 rounded px-1 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
            min="1"
          />
          <button
            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
            type="button"
          >
            <Plus size={12} />
          </button>
        </div>
        <button
          onClick={() => onRemove(item.product.id)}
          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          type="button"
        >
          <Trash2 size={16} />
        </button>
      </div>
    );
  },
);

CartItemComponent.displayName = "CartItemComponent";