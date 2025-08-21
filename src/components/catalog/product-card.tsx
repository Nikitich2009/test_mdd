import type { Product } from "../../types/products";
import { Button } from "../ui";
import { useAppDispatch, addToCart } from "../../store";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  
  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };
  
  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 h-full flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-56 w-full object-cover"
      />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>{product.name}</h3>
        <p className="mt-1 text-sm text-gray-500 flex-1" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>{product.description}</p>
        <div className="mt-3 text-2xl font-bold">{product.price} ₽</div>
        <Button 
          onClick={handleAddToCart}
          className="mt-4 w-full bg-black text-white hover:bg-gray-800"
        >
          В корзину
        </Button>
      </div>
    </article>
  );
}
