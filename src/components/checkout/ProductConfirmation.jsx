import { Link } from "react-router";

function ProductConfirmation({ orderNumber }) {
  // L4 => View
  return (
    <div className="flex flex-col items-center gap-4 py-8 text-center">
      <h2 className="text-2xl font-bold text-gray-800">Order placed!</h2>
      <p className="text-sm text-gray-600">Your order number is</p>
      <p className="font-bold text-red-off">{orderNumber}</p>
      <Link to="/" className="rounded-md bg-gray-800 px-5 py-2 text-sm font-bold text-white">
        Back to home
      </Link>
    </div>
  );
}

export default ProductConfirmation;
