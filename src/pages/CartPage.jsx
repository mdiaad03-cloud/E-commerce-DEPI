import { Link } from "react-router";
import CartRow from "../components/cart/CartRow";
import CartTotals from "../components/cart/CartTotals";
import EmptyState from "../components/ui/EmptyState";
import useCart from "../hooks/useCart";

function CartPage() {
  // L1 => Data
  const { items } = useCart();

  // L4 => View
  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        text="Add some products and they will show up here."
        action={
          <Link to="/" className="rounded-md bg-gray-800 px-5 py-2 text-sm font-bold text-white">
            Continue shopping
          </Link>
        }
      />
    );
  }
  return (
    <div className="max-w-page mx-auto w-full px-4 py-8">
      <h1 className="mb-6 text-3xl font-medium text-black">Shopping Cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
        <ul>
          {items.map((item) => (
            <CartRow key={item.id} {...item} />
          ))}
        </ul>
        <aside className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-lg">
          <h2 className="text-lg font-bold text-gray-800">Summary</h2>
          <CartTotals />
          <Link
            to="/checkout"
            className="rounded-md bg-red-off py-3 text-center text-sm font-bold text-white hover:brightness-90"
          >
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default CartPage;
