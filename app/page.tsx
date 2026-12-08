import Hero from "@/components/Hero";
import TrustRow from "@/components/TrustRow";
import ProductGrid from "@/components/ProductGrid";
import Combos from "@/components/Combos";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustRow />
      <ProductGrid />
      <Combos />
      <AboutSection />
      <ReviewsSection />
      <FAQ />
    </>
  );
}