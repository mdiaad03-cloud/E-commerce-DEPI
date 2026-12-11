import FlashSales from "../components/home/FlashSales";
import Hero from "../components/home/Hero";
import ProductsSection from "../components/home/ProductsSection";
import Trending from "../components/home/Trending";

function Home() {
  // L4 => View
  return (
    <div className="flex flex-col gap-14 py-8">
      <Hero />
      <FlashSales />
      <Trending />
      <ProductsSection />
    </div>
  );
}

export default Home;
