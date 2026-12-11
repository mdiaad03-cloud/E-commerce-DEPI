import useFetch from "../../hooks/useFetch";
import { getAllProducts } from "../../services/productsService";
import ProductGrid from "../product/ProductGrid";
import ErrorMessage from "../ui/ErrorMessage";
import Section from "../ui/Section";
import Spinner from "../ui/Spinner";

const getTrending = (signal) => getAllProducts(4, signal, { sortBy: "rating", order: "desc" });

function Trending() {
  // L2 => Api Call
  const { data: products, loading, error, retry } = useFetch(getTrending);

  // L4 => View
  return (
    <Section id="trending" title="Trending">
      {loading && <Spinner />}
      {error && <ErrorMessage message="Could not load trending products." onRetry={retry} />}
      {products && <ProductGrid products={products} />}
    </Section>
  );
}

export default Trending;
