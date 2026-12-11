import useCart from "../../hooks/useCart";
import { formatPrice, getNewPrice } from "../../utils/price";
import CartTotals from "../cart/CartTotals";

function OrderSummary({ customer, onBack, onPlaceOrder }) {
  // L1 => Data
  const { items } = useCart();
  const details = [
    { id: 1, title: "Name", value: customer.fullName },
    { id: 2, title: "Email", value: customer.email },
    { id: 3, title: "Phone", value: customer.phone },
    { id: 4, title: "City", value: customer.city },
    { id: 5, title: "Address", value: customer.address },
    {
      id: 6,
      title: "Payment",
      value: customer.paymentMethod === "card" ? "Card" : "Cash on delivery",
    },
  ];

  // L4 => View
  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 text-sm text-gray-800">
            <span>
              {item.title} × {item.quantity}
            </span>
            <span className="font-bold">
              {formatPrice(getNewPrice(item.price, item.discountPercentage) * item.quantity)}
            </span>
          </li>
        ))}
      </ul>
      <CartTotals />
      <dl className="flex flex-col gap-2 rounded-lg bg-gray-100 p-4 text-sm">
        {details.map((detail) => (
          <div key={detail.id} className="flex justify-between gap-4">
            <dt className="text-gray-600">{detail.title}</dt>
            <dd className="min-w-0 text-right wrap-anywhere text-gray-800">{detail.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-md border border-gray-200 px-6 py-3 text-sm font-bold text-gray-800 cursor-pointer"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onPlaceOrder}
          className="flex-1 rounded-md bg-red-off py-3 text-sm font-bold text-white cursor-pointer"
        >
          Place order
        </button>
      </div>
    </div>
  );
}

export default OrderSummary;
