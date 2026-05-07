import { ChevronDown } from "lucide-react";
import { landingDefaults } from "../data/landingDefaults";

export default function Hero({ content = landingDefaults.hero }) {
  const titleParts = content.title.split(content.highlightedWord);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${content.image}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/10" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div>
          <span className="text-cta uppercase tracking-[0.3em] font-semibold text-sm mb-4 block">
            {content.eyebrow}
          </span>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter">
            {titleParts[0]}
            <span className="text-cta italic">{content.highlightedWord}</span>
            {titleParts.slice(1).join(content.highlightedWord)}
          </h1>
          <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            {content.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#booking" className="btn-primary">
              {content.primaryCta}
            </a>
            <a
              href="#servicios"
              className="px-8 py-4 border border-cta/8 hover:border-cta/50 transition-colors uppercase tracking-widest font-semibold text-xs flex items-center justify-center"
            >
              {content.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted/40 animate-bounce">
        <ChevronDown size={32} />
      </div>

      <div className="hidden lg:block absolute left-10 top-1/2 -rotate-90 origin-left text-[10px] uppercase tracking-[1em] text-muted/40">
        Premium Grooming Experience
      </div>
    </section>
  );
}
