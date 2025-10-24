import { Star } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah M.",
      quote: "My energy levels have never been better. The personalized stack actually works!",
      rating: 5,
    },
    {
      name: "James L.",
      quote: "Finally, supplements that make sense for my lifestyle. No more guessing what I need.",
      rating: 5,
    },
    {
      name: "Emily R.",
      quote: "The daily packs make it so easy to stay consistent. I've noticed real improvements.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-mint-green/30 to-off-white">
      <div className="container px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center text-forest-green mb-16">
          What Our Customers Say
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-forest-green text-forest-green" />
                ))}
              </div>
              <p className="text-forest-green/80 mb-6 text-lg">
                "{testimonial.quote}"
              </p>
              <p className="font-heading font-semibold text-forest-green">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};