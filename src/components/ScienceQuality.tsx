import { Check } from "lucide-react";
import scienceImg from "@/assets/science-quality.jpg";

export const ScienceQuality = () => {
  const features = [
    "Clinically proven ingredients",
    "Optimized for maximum absorption",
    "Third-party tested for purity",
    "No fillers or artificial additives",
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-off-white to-mint-green/30">
      <div className="container px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="animate-slide-up">
            <img 
              src={scienceImg} 
              alt="Premium supplement bottles with scientific equipment" 
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
          </div>
          
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-forest-green mb-6">
              Science & Quality
            </h2>
            <p className="text-lg text-forest-green/80 mb-8">
              Formulated with clinically proven ingredients, optimized for absorption. 
              Every supplement in your stack is backed by research and manufactured to 
              the highest standards.
            </p>
            
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-forest-green flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-forest-green/80 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};