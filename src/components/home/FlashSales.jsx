import useFetch from "../../hooks/useFetch";
import { getAllProducts } from "../../services/productsService";
import ProductCard from "../product/ProductCard";
import ErrorMessage from "../ui/ErrorMessage";
import Section from "../ui/Section";
import Spinner from "../ui/Spinner";

const getFlashSales = (signal) => getAllProducts(8, signal);

function FlashSales() {
  // L2 => Api Call
  const { data: products, loading, error, retry } = useFetch(getFlashSales);

  // L4 => View
  return (
    <Section title="Flash Sales" className="flash-sales">
      {loading && <Spinner />}
      {error && <ErrorMessage message="Could not load the deals." onRetry={retry} />}
      {products && (
        <div className="flex gap-5 overflow-x-auto snap-x scroll-px-1 px-1 pb-6">
          {products.map((product) => (
            <div key={product.id} className="w-70 shrink-0 snap-start">
              <ProductCard {...product} showDeal />
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

export default FlashSales;
