import { useState } from "react";
import useCart from "../../hooks/useCart";
import { formatPrice, getNewPrice } from "../../utils/price";
import RatingStars from "../ui/RatingStars";

function ProductInfo({ product }) {
  // L1 => Data
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const { title, brand, rating, price, discountPercentage, stock, description, reviews } = product;

  // L3 => Logic
  const dis = Math.round(discountPercentage);
  const outOfStock = stock === 0;

  // L4 => View
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
      {brand && <p className="text-sm text-gray-600">Brand: {brand}</p>}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <RatingStars rating={rating} />
        <span>
          {rating} ({reviews?.length ?? 0} reviews)
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-2xl font-bold text-red-off">
          {formatPrice(getNewPrice(price, discountPercentage))}
        </span>
        {dis > 0 && <del className="text-sm text-gray-600">{formatPrice(price)}</del>}
        {dis > 0 && (
          <span className="rounded-xs bg-red-off px-1.5 py-0.75 text-xs font-semibold text-white">
            -{dis}%
          </span>
        )}
      </div>
      <p className={`text-sm font-bold ${outOfStock ? "text-red-off" : "text-green-700"}`}>
        {outOfStock ? "Out of stock" : `In stock (${stock} available)`}
      </p>
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>
      {!outOfStock && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-md border border-gray-200">
            <button
              type="button"
              onClick={() => setQuantity(quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="size-10 cursor-pointer disabled:opacity-30"
            >
              −
            </button>
            <span className="w-10 text-center font-bold" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              disabled={quantity >= stock}
              aria-label="Increase quantity"
              className="size-10 cursor-pointer disabled:opacity-30"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, quantity)}
            className="rounded-md bg-gray-800 px-8 py-3 text-sm font-bold text-white hover:bg-black cursor-pointer"
          >
            Add to cart
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductInfo;
