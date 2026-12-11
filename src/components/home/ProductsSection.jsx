import { useCallback } from "react";
import { useSearchParams } from "react-router";
import useFetch from "../../hooks/useFetch";
import {
  getAllCategories,
  getAllProducts,
  getProductsByCategory,
  searchProducts,
} from "../../services/productsService";
import { getCategoryName } from "../../utils/text";
import ProductGrid from "../product/ProductGrid";
import SearchNotFound from "../product/SearchNotFound";
import EmptyState from "../ui/EmptyState";
import ErrorMessage from "../ui/ErrorMessage";
import Section from "../ui/Section";
import Spinner from "../ui/Spinner";

function ProductsSection() {
  // L1 => Data
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const query = (searchParams.get("q") ?? "").trim();

  // L2 => Api Call
  const getProducts = useCallback(
    async (signal) => {
      if (query) {
        // search endpoint has no category filter, so filter here
        const results = await searchProducts(query, signal);
        return category ? results.filter((product) => product.category === category) : results;
      }
      if (category) {
        return getProductsByCategory(category, signal);
      }
      return getAllProducts(20, signal);
    },
    [category, query],
  );
  const { data: products, loading, error, retry } = useFetch(getProducts);
  const { data: categories } = useFetch(getAllCategories);

  // L3 => Logic
  const slugs = (categories ?? []).slice(0, 10).map((item) => item.slug);
  if (category && !slugs.includes(category)) {
    slugs.push(category);
  }
  const chips = [
    { id: "all", slug: "", name: "All" },
    ...slugs.map((slug) => ({ id: slug, slug, name: getCategoryName(slug) })),
  ];
  const handleCategory = (slug) => {
    const params = new URLSearchParams(searchParams);
    if (slug) {
      params.set("category", slug);
    } else {
      params.delete("category");
    }
    setSearchParams(params, { preventScrollReset: true });
  };
  const handleClear = () => setSearchParams({}, { preventScrollReset: true });

  // L4 => View
  return (
    <Section id="products" title={query ? `Results for '${query}'` : "Our Products"}>
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => handleCategory(chip.slug)}
            aria-pressed={chip.slug === category}
            className={`rounded-full border px-4 py-1.5 text-xs font-bold cursor-pointer ${
              chip.slug === category
                ? "border-gray-800 bg-gray-800 text-white"
                : "border-gray-200 text-gray-600 hover:border-gray-800"
            }`}
          >
            {chip.name}
          </button>
        ))}
      </div>
      {loading && <Spinner />}
      {error && <ErrorMessage message="Could not load products." onRetry={retry} />}
      {products && products.length > 0 && <ProductGrid products={products} />}
      {products && products.length === 0 && query && (
        <SearchNotFound query={query} onClear={handleClear} />
      )}
      {products && products.length === 0 && !query && (
        <EmptyState title="No products yet" text="This category is empty for now." />
      )}
    </Section>
  );
}

export default ProductsSection;
