import { Link } from "react-router";
import useCart from "../../hooks/useCart";
import { formatPrice, getNewPrice } from "../../utils/price";
import RatingStars from "../ui/RatingStars";
import DealCountdown from "./DealCountdown";

function ProductCard({
  id,
  title,
  description,
  price,
  discountPercentage = 0,
  rating,
  stock,
  reviews,
  thumbnail,
  showDeal = false,
}) {
  // L1 => Data
  const { addToCart } = useCart();

  // L3 => Logic
  const dis = Math.round(discountPercentage);
  const newPrice = getNewPrice(price, discountPercentage);
  const outOfStock = stock === 0;
  const handleAddToCart = () => addToCart({ id, title, price, discountPercentage, thumbnail });

  // L4 => View
  return (
    <div className="card flex flex-col w-full max-w-75 h-full bg-white shadow-lg rounded-lg">
      {showDeal && <DealCountdown />}
      <Link
        to={`/products/${id}`}
        className="card-mid flex items-center justify-center h-40.5 mt-2"
      >
        <img className="h-40 w-60 object-contain" src={thumbnail} alt={title} loading="lazy" />
      </Link>
      <div className="card-down flex flex-1 flex-col gap-1.5 py-4 px-6">
        <h3 className="text-base font-bold text-gray-800 line-clamp-1">
          <Link to={`/products/${id}`} className="hover:underline">
            {title}
          </Link>
        </h3>
        <p className="text-xs text-gray-600 line-clamp-2">{description}</p>
        <div className="rating flex items-center gap-1">
          <RatingStars rating={rating} />
          <span className="text-xs text-gray-600">({reviews?.length ?? stock})</span>
        </div>
        <div className="price flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-red-off">{formatPrice(newPrice)}</span>
          {dis > 0 && <del className="text-xs text-gray-600">{formatPrice(price)}</del>}
          {dis > 0 && (
            <span className="sale py-0.75 px-1.5 rounded-xs bg-red-off text-[10px] font-semibold text-white">
              -{dis}%
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="mt-auto rounded-md bg-gray-800 py-2 text-xs font-bold text-white hover:bg-black cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        >
          {outOfStock ? "Out of stock" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
