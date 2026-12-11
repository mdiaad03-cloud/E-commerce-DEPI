import useCart from "../../hooks/useCart";
import { formatPrice, getShippingCost } from "../../utils/price";

function CartTotals() {
  // L1 => Data
  const { subtotal } = useCart();

  // L3 => Logic
  const shipping = getShippingCost(subtotal);

  // L4 => View
  return (
    <dl className="flex flex-col gap-3 text-sm text-gray-600">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Shipping</dt>
        <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
      </div>
      <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold text-gray-800">
        <dt>Total</dt>
        <dd>{formatPrice(subtotal + shipping)}</dd>
      </div>
    </dl>
  );
}

export default CartTotals;
