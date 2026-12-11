import { useCallback } from "react";
import { useParams } from "react-router";
import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductReviews from "../components/product/ProductReviews";
import RelatedProducts from "../components/product/RelatedProducts";
import Breadcrumb from "../components/ui/Breadcrumb";
import ErrorMessage from "../components/ui/ErrorMessage";
import NotFound from "../components/ui/NotFound";
import Spinner from "../components/ui/Spinner";
import useFetch from "../hooks/useFetch";
import { getProductById } from "../services/productsService";
import { getCategoryName } from "../utils/text";

function ProductDetailsPage() {
  // L1 => Data
  const { id } = useParams();

  // L2 => Api Call
  const getProduct = useCallback((signal) => getProductById(id, signal), [id]);
  const { data: product, loading, error, retry } = useFetch(getProduct);

  // L4 => View
  if (loading) {
    return <Spinner />;
  }
  if (error) {
    // DummyJSON answers 404 for a missing id and 400 for a non numeric one
    if (error.response?.status === 404 || error.response?.status === 400) {
      return <NotFound title="Product not found" text="This product does not exist." />;
    }
    return <ErrorMessage message="Could not load this product." onRetry={retry} />;
  }
  const breadcrumb = [
    { id: 1, label: "Home", to: "/" },
    {
      id: 2,
      label: getCategoryName(product.category),
      to: `/?category=${product.category}#products`,
    },
    { id: 3, label: product.title },
  ];
  return (
    <div key={product.id} className="max-w-page mx-auto flex w-full flex-col gap-10 px-4 py-8">
      <Breadcrumb items={breadcrumb} />
      <div className="grid gap-8 md:grid-cols-2">
        <ProductGallery images={product.images} title={product.title} />
        <ProductInfo product={product} />
      </div>
      <ProductReviews reviews={product.reviews} />
      <RelatedProducts category={product.category} currentId={product.id} />
    </div>
  );
}

export default ProductDetailsPage;
