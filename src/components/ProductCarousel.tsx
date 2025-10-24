import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export const ProductCarousel = () => {
  const products = [
    {
      name: "Vitamin D3 + K2",
      benefit: "Bone health & immune support",
      price: "$12",
    },
    {
      name: "Magnesium Glycinate",
      benefit: "Sleep & relaxation",
      price: "$15",
    },
    {
      name: "CoQ10",
      benefit: "Energy & heart health",
      price: "$18",
    },
    {
      name: "Omega-3 EPA/DHA",
      benefit: "Brain & cardiovascular support",
      price: "$20",
    },
    {
      name: "B-Complex",
      benefit: "Energy metabolism",
      price: "$14",
    },
  ];

  return (
    <section className="py-24 bg-off-white">
      <div className="container px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center text-forest-green mb-4">
          Build Your Stack
        </h2>
        <p className="text-center text-forest-green/70 mb-12 text-lg">
          Choose from our selection of premium single-ingredient supplements
        </p>
        
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-max px-4">
            {products.map((product, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all w-72 flex-shrink-0 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-full h-48 bg-mint-green rounded-xl mb-4 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/80 flex items-center justify-center">
                    <span className="text-4xl">💊</span>
                  </div>
                </div>
                
                <h3 className="font-heading text-xl font-semibold text-forest-green mb-2">
                  {product.name}
                </h3>
                <p className="text-forest-green/70 mb-4 text-sm">
                  {product.benefit}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-forest-green">
                    {product.price}
                  </span>
                  <Button size="sm" variant="outline" className="gap-1">
                    <Plus className="w-4 h-4" />
                    Add to Stack
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};