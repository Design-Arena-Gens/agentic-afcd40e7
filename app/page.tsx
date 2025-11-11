import Header from "@/components/Header";
import CategoryBar from "@/components/CategoryBar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryBar />
      <Hero />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}
