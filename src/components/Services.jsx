import { Clock, Crown, Scissors, Shield, Star, Zap } from "lucide-react";
import { landingDefaults } from "../data/landingDefaults";

const iconMap = {
  scissors: Scissors,
  zap: Zap,
  shield: Shield,
  crown: Crown,
  star: Star,
  clock: Clock,
};

export default function Services({ services = landingDefaults.services }) {
  const fallback =
    "https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=2070&auto=format&fit=crop";

  return (
    <section id="servicios" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary uppercase tracking-[0.2em] text-sm">Nuestra Maestria</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">SERVICIOS DE ELITE</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Scissors;

            return (
              <div
                key={service.id || service.title}
                className="group relative overflow-hidden glass-card h-[400px] flex flex-col justify-end"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-30 group-hover:opacity-50"
                  onError={(event) => {
                    if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-black/10 to-transparent" />

                <div className="relative z-10 p-4">
                  <div className="mb-4 transform transition-transform group-hover:-translate-y-2">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted mb-4 line-clamp-2">{service.desc}</p>

                  <div className="flex justify-between items-center pt-4 border-t border-cta/6">
                    <span className="text-primary font-bold text-xl">{service.price}</span>
                    <span className="text-muted text-sm flex items-center gap-1">
                      <Clock size={14} /> {service.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
