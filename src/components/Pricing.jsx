import { landingDefaults } from "../data/landingDefaults";

export default function Pricing({ priceList = landingDefaults.pricing }) {
  return (
    <section id="precios" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary uppercase tracking-[0.2em] text-sm">Transparencia</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">LISTA DE PRECIOS</h2>
            <div className="w-20 h-1 bg-primary mx-auto mt-4" />
          </div>

          <div className="space-y-6">
            {priceList.map((item) => (
              <div
                key={item.id || item.item}
                className="flex items-center gap-4 group"
              >
                <span className="text-xl font-serif font-semibold group-hover:text-primary transition-colors whitespace-nowrap">
                  {item.item}
                </span>
                <div className="flex-grow border-b border-cta/6 border-dotted group-hover:border-primary/30 transition-colors" />
                <span className="text-2xl font-bold text-primary italic">{item.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-surface border border-cta/10 text-center relative overflow-hidden group shadow-soft">
            <div className="absolute top-0 left-0 w-full h-1 bg-cta opacity-30" />
            <h3 className="text-xl font-bold mb-4 italic">BUSCAS ALGO ESPECIAL?</h3>
            <p className="text-muted mb-6 font-light">
              Ofrecemos servicios personalizados para eventos, bodas y grupos corporativos.
              Contactanos para un presupuesto a medida.
            </p>
            <a
              href="#contacto"
              className="text-primary hover:underline uppercase tracking-widest text-xs font-bold transition-all"
            >
              Consultar Paquetes Especiales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
