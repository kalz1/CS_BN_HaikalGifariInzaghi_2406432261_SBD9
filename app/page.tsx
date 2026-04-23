import Header from "@/app/header";
import Hero from "@/app/hero";
import About from "@/app/about";
import Products from "@/app/product";
import Footer from "@/app/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans scroll-smooth">
      <Header />
      <Hero />
      <About />
      <Products />
      <Footer />
    </div>
  );
}