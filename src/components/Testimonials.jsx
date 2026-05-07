import { Quote, Star } from "lucide-react";
import { landingDefaults } from "../data/landingDefaults";

export default function Testimonials({ testimonials = landingDefaults.testimonials }) {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary uppercase tracking-[0.2em] text-sm">Resenas</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 italic">CLIENTES SATISFECHOS</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id || testimonial.name}
              className="glass-card relative pt-12"
            >
              <div className="absolute -top-6 left-6 w-12 h-12 bg-primary flex items-center justify-center rounded-md shadow-soft">
                <Quote size={24} className="text-black" />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(Number(testimonial.rating) || 0)].map((_, starIndex) => (
                  <Star key={starIndex} size={14} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted italic mb-6 leading-relaxed">"{testimonial.comment}"</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-1 bg-primary" />
                <span className="font-bold text-sm uppercase tracking-widest">
                  {testimonial.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
