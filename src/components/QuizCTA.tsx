import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export const QuizCTA = () => {
  return (
    <section className="py-24 bg-forest-green">
      <div className="container px-4 text-center">
        <div className="max-w-3xl mx-auto animate-slide-up">
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-mint-green" />
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Let our AI nutritionist design your stack
          </h2>
          <p className="text-mint-green/90 text-lg mb-8">
            Answer a few questions and get a personalized supplement plan backed by science
          </p>
          <Button 
            size="lg" 
            className="bg-white text-forest-green hover:bg-mint-green hover:text-forest-green text-lg px-12 py-6 h-auto shadow-xl"
          >
            Start Now
          </Button>
        </div>
      </div>
    </section>
  );
};