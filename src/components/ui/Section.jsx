import { Link } from "react-router";

function Section({ id, title, viewAllTo = "/#products", className = "", children }) {
  // L4 => View
  return (
    <section
      id={id}
      className={`flex w-full flex-col gap-8 max-w-page mx-auto px-4 scroll-mt-4 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl font-medium text-black">{title}</h2>
        <Link to={viewAllTo} className="text-sm text-gray-600 hover:text-black whitespace-nowrap">
          View All
        </Link>
      </div>
      {children}
    </section>
  );
}

export default Section;
