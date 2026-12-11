import { useCallback } from "react";
import useFetch from "../../hooks/useFetch";
import { getProductsByCategory } from "../../services/productsService";
import ErrorMessage from "../ui/ErrorMessage";
import Spinner from "../ui/Spinner";
import ProductGrid from "./ProductGrid";

function RelatedProducts({ category, currentId }) {
  // L2 => Api Call
  const getRelated = useCallback((signal) => getProductsByCategory(category, signal), [category]);
  const { data, loading, error, retry } = useFetch(getRelated);

  // L3 => Logic
  const related = (data ?? []).filter((product) => product.id !== currentId).slice(0, 4);

  // L4 => View
  if (data && related.length === 0) {
    return null;
  }
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium text-black">You might also like</h2>
      {loading && <Spinner />}
      {error && <ErrorMessage message="Could not load related products." onRetry={retry} />}
      {data && <ProductGrid products={related} />}
    </section>
  );
}

export default RelatedProducts;
