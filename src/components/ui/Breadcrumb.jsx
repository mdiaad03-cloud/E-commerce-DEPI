import { Link } from "react-router";

function Breadcrumb({ items }) {
  // L4 => View
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
        {items.map((item, index) => (
          <li key={item.id} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.to ? (
              <Link to={item.to} className="hover:text-black hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-bold text-gray-800">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
