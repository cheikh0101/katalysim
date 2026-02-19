import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Collections from "@/components/home/Collections";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Collections />
        <FeaturedProperties />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
