import { Facebook, Instagram, Mail, MapPin, Phone, Scissors, Twitter } from "lucide-react";
import { landingDefaults } from "../data/landingDefaults";

export default function Footer({ content = landingDefaults.footer }) {
  return (
    <footer id="contacto" className="bg-surface border-t border-cta/6 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-md">
                <Scissors size={20} className="text-black" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tighter text-text">
                {content.brand}
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed">{content.description}</p>
            <div className="flex gap-4">
              <a href={content.instagram || "#"} className="p-2 bg-white/5 hover:bg-primary hover:text-black transition-colors rounded-md">
                <Instagram size={18} />
              </a>
              <a href={content.facebook || "#"} className="p-2 bg-white/5 hover:bg-primary hover:text-black transition-colors rounded-md">
                <Facebook size={18} />
              </a>
              <a href={content.twitter || "#"} className="p-2 bg-white/5 hover:bg-primary hover:text-black transition-colors rounded-md">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-text">Navegacion</h4>
            <ul className="space-y-4 text-muted text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-primary transition-colors">Servicios</a></li>
              <li><a href="#barberos" className="hover:text-primary transition-colors">Barberos</a></li>
              <li><a href="#precios" className="hover:text-primary transition-colors">Precios</a></li>
              <li><a href="#booking" className="hover:text-primary transition-colors">Reservar Cita</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-text">Contacto</h4>
            <ul className="space-y-4 text-muted text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>{content.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>{content.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span>{content.email}</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-text">Horarios</h4>
            <ul className="space-y-4 text-muted text-sm">
              {content.hours.map((item) => (
                <li key={item.label} className="flex justify-between border-b border-cta/8 pb-2 gap-4">
                  <span>{item.label}</span>
                  <span className={item.value === "CERRADO" ? "text-primary font-bold" : "text-text"}>
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-cta/8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-muted">
          <p>2024 Royal Gentlemen Barberia. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-text transition-colors">Politica de Privacidad</a>
            <a href="#" className="hover:text-text transition-colors">Terminos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
