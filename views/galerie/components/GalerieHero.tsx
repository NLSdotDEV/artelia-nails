import { ArrowDown } from "lucide-react";
import type { GaleriePageData } from "../services/galerie.service";

interface GalerieHeroProps {
  hero: GaleriePageData["hero"];
}

export function GalerieHero({ hero }: GalerieHeroProps) {
  return (
    <section className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 pt-12 sm:pt-16 pb-10 sm:pb-14 text-center overflow-hidden">
      <div
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-rose-accent/20 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      {hero.eyebrow && (
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.3em] text-rose-vibrant block mb-3">
          {hero.eyebrow}
        </span>
      )}
      <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-bold text-bordeaux uppercase tracking-tight leading-tight">
        {hero.title}
        <span className="font-playfair italic font-normal lowercase text-warm-neutral">
          {hero.italicAccent}
        </span>
      </h1>
      <p className="text-xs sm:text-sm text-warm-neutral/80 max-w-xl mx-auto mt-4 leading-relaxed">
        {hero.description}
      </p>

      <div className="mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] font-semibold text-bordeaux/80">
        <span>{hero.scrollHint}</span>
        <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}
