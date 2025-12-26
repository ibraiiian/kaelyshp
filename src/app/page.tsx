import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSlider from "@/components/TrustSlider";
import ProductSection from "@/components/ProductSection";
import StoreRatingSection from "@/components/StoreRatingSection";
import FAQSection from "@/components/FAQSection";
import AboutSection from "@/components/AboutSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50">
      <Navbar />
      <Hero />
      <TrustSlider />
      <ProductSection />
      <StoreRatingSection />
      <FAQSection />
      <AboutSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}

