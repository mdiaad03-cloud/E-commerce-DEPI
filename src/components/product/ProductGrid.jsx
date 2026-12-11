import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
  // L4 => View
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map((product) => (
        <div key={product.id} className="flex justify-center">
          <ProductCard {...product} />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
