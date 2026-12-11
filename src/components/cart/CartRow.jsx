import { Link } from "react-router";
import useCart from "../../hooks/useCart";
import { formatPrice, getNewPrice } from "../../utils/price";

function CartRow({ id, title, price, discountPercentage, thumbnail, quantity }) {
  // L1 => Data
  const { increaseQuantity, decreaseQuantity, deleteFromCart } = useCart();

  // L3 => Logic
  const unitPrice = getNewPrice(price, discountPercentage);

  // L4 => View
  return (
    <li className="flex flex-wrap items-center gap-4 border-b border-gray-200 py-4">
      <Link to={`/products/${id}`}>
        <img
          className="size-20 rounded-md bg-gray-100 object-contain"
          src={thumbnail}
          alt={title}
        />
      </Link>
      <div className="flex-1 min-w-40">
        <h3 className="text-sm font-bold text-gray-800">{title}</h3>
        <p className="text-xs text-gray-600">{formatPrice(unitPrice)}</p>
      </div>
      <div className="flex items-center rounded-md border border-gray-200">
        <button
          type="button"
          onClick={() => decreaseQuantity(id)}
          aria-label={`Decrease quantity of ${title}`}
          className="size-8 cursor-pointer"
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-bold">{quantity}</span>
        <button
          type="button"
          onClick={() => increaseQuantity(id)}
          aria-label={`Increase quantity of ${title}`}
          className="size-8 cursor-pointer"
        >
          +
        </button>
      </div>
      <span className="w-24 text-right text-sm font-bold text-gray-800">
        {formatPrice(unitPrice * quantity)}
      </span>
      <button
        type="button"
        onClick={() => deleteFromCart(id)}
        aria-label={`Remove ${title}`}
        className="text-xs font-bold text-red-off hover:underline cursor-pointer"
      >
        Remove
      </button>
    </li>
  );
}

export default CartRow;
