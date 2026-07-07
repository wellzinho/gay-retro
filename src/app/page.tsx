import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import AudienceSection from "@/components/AudienceSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import PlaylistSection from "@/components/PlaylistSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <HeroSection />
        <StatsBar />
        <AudienceSection />
        <TestimonialsSection />
        <AboutSection />
        <ProductsSection />
        <PlaylistSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
