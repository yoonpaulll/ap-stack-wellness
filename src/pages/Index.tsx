import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { ScienceQuality } from "@/components/ScienceQuality";
import { ProductCarousel } from "@/components/ProductCarousel";
import { Testimonials } from "@/components/Testimonials";
import { QuizCTA } from "@/components/QuizCTA";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <HowItWorks />
      <ScienceQuality />
      <ProductCarousel />
      <Testimonials />
      <QuizCTA />
      <Footer />
    </div>
  );
};

export default Index;