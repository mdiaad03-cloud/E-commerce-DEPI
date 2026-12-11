import { Link } from "react-router";

function NotFound({
  title = "Page not found",
  text = "The page you are looking for does not exist.",
}) {
  // L4 => View
  return (
    <div className="flex flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-7xl font-black text-red-off">404</p>
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      <p className="text-sm text-gray-600">{text}</p>
      <Link to="/" className="rounded-md bg-gray-800 px-5 py-2 text-sm font-bold text-white">
        Back to home
      </Link>
    </div>
  );
}

export default NotFound;
