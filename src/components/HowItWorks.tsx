import { ClipboardList, Package, Calendar } from "lucide-react";

export const HowItWorks = () => {
  const steps = [
    {
      icon: ClipboardList,
      title: "Answer simple questions",
      description: "Tell us about your lifestyle, health goals, and dietary preferences",
    },
    {
      icon: Package,
      title: "Get your personalized stack",
      description: "Our AI analyzes your needs and creates your perfect supplement combination",
    },
    {
      icon: Calendar,
      title: "Receive your daily packs monthly",
      description: "Convenient daily sachets delivered to your door every month",
    },
  ];

  return (
    <section className="py-24 bg-off-white">
      <div className="container px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center text-forest-green mb-16 animate-slide-up">
          How It Works
        </h2>
        
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-mint-green flex items-center justify-center">
                <step.icon className="w-10 h-10 text-forest-green" />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-forest-green mb-3">
                {step.title}
              </h3>
              <p className="text-forest-green/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};