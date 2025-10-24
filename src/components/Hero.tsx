import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-mint-green/80 to-off-white/90" />
      </div>
      
      <div className="container relative z-10 px-4 py-20 text-center animate-fade-in">
        <h1 className="font-heading text-5xl md:text-7xl font-bold text-forest-green mb-6 leading-tight">
          Personalized by you,<br />perfected by science.
        </h1>
        <p className="text-xl md:text-2xl text-forest-green/80 mb-8 max-w-2xl mx-auto">
          Your daily supplement stack, customized for your lifestyle.
        </p>
        <Button variant="hero" size="lg" className="text-lg px-12 py-6 h-auto">
          Take the Quiz
        </Button>
      </div>
    </section>
  );
};