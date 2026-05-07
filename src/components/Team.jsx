import { Instagram, Twitter } from "lucide-react";
import { landingDefaults } from "../data/landingDefaults";

export default function Team({ barbers = landingDefaults.team }) {
  return (
    <section id="barberos" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary uppercase tracking-[0.2em] text-sm">Nuestro Equipo</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 italic">MAESTROS DE LA NAVAJA</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {barbers.map((barber) => (
            <div
              key={barber.id || barber.name}
              className="text-center group"
            >
              <div className="relative mb-6 overflow-hidden">
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="w-full grayscale group-hover:grayscale-0 transition-all duration-500 object-cover aspect-[4/5] scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-x-0 bottom-0 py-4 bg-primary/95 flex justify-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 shadow-soft">
                  <a href={barber.instagram || "#"} className="text-black hover:opacity-70">
                    <Instagram size={20} />
                  </a>
                  <a href={barber.twitter || "#"} className="text-black hover:opacity-70">
                    <Twitter size={20} />
                  </a>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-1">{barber.name}</h3>
              <p className="text-primary text-xs uppercase tracking-widest font-bold mb-4">
                {barber.role}
              </p>
              <p className="text-muted text-sm max-w-[250px] mx-auto italic">"{barber.bio}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
