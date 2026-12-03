import { Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { HomePageData } from "../services/home.service";

interface HeroSectionProps {
  hero: HomePageData["hero"];
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section
      className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 pt-8 sm:pt-12 pb-16 sm:pb-24 overflow-hidden"
      id="accueil"
    >
      <div
        className="absolute top-20 right-28 w-72 h-72 sm:w-96 sm:h-96 bg-rose-accent/20 rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-10 w-64 h-64 sm:w-80 sm:h-80 bg-card-soft/60 rounded-full blur-2xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="flex justify-start lg:justify-end mb-4">
        <span className="text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.25em] uppercase text-warm-neutral/70 font-medium">
          {hero.eyebrowNotice}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col justify-center pr-0 lg:pr-6">
          <div className="flex items-start gap-4 sm:gap-6 mb-4">
            <div className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 bg-card-soft rounded-md overflow-hidden shadow-sm p-1.5 border border-rose-accent/30 hidden sm:block">
              <img
                src={hero.accentImage.src}
                alt={hero.accentImage.alt}
                className="w-full h-full object-cover rounded-sm"
              />
            </div>
            <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-bordeaux tracking-tight leading-[1.12]">
              {hero.headlineLine1}
              <br />
              <span className="font-playfair italic font-normal tracking-normal text-warm-neutral">
                {hero.headlineItalic}
              </span>
              <br />
              {hero.headlineLine2}
            </h1>
          </div>

          <div className="my-5 sm:my-6 flex items-center space-x-4">
            <a
              className="group flex items-center gap-3"
              href={hero.discoverCta.href}
            >
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-bordeaux flex items-center justify-center relative transition-transform duration-300 group-hover:scale-110">
                <span className="w-2.5 h-2.5 rounded-full bg-bordeaux" />
                <span className="absolute inset-0 rounded-full border border-dashed border-bordeaux/40 animate-spin-slow" />
              </span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-bordeaux group-hover:translate-x-1 transition-transform">
                {hero.discoverCta.label}
              </span>
            </a>
          </div>

          <Card className="mt-2 w-full max-w-sm bg-white/70 backdrop-blur-sm p-3 rounded-lg border-rose-accent/25 shadow-luxury group gap-0">
            <CardContent className="p-0 flex items-center gap-4">
              <div className="relative w-24 h-20 rounded overflow-hidden shrink-0">
                <img
                  src={hero.videoWidget.image.src}
                  alt={hero.videoWidget.image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-bordeaux/20 flex items-center justify-center">
                  <span className="w-7 h-7 rounded-full bg-white/95 text-bordeaux flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Play
                      className="size-3.5 translate-x-0.5 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-bordeaux">
                  {hero.videoWidget.title}
                </p>
                <p className="text-xs text-warm-neutral/90 line-clamp-2 mt-0.5 font-light">
                  {hero.videoWidget.subtitle}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-6 relative flex justify-center items-center mt-4 lg:mt-0">
          <div
            className="absolute right-0 sm:-right-4 top-4 w-64 h-72 sm:w-96 sm:h-[440px] bg-card-soft/90 rounded-2xl -z-10 border border-rose-accent/20"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 bg-white">
            <img
              src={hero.featuredImage.src}
              alt={hero.featuredImage.alt}
              fetchPriority="high"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-bordeaux/20 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>

          <div
            className="absolute left-2 sm:left-4 lg:-left-6 bottom-6 sm:bottom-12 z-20 w-24 h-24 sm:w-32 sm:h-32 bg-gold-seal text-bordeaux rounded-full p-2 shadow-xl flex items-center justify-center transform hover:scale-105 transition-transform"
            aria-hidden="true"
          >
            <div className="relative w-full h-full rounded-full border border-bordeaux/30 flex items-center justify-center text-center">
              <svg
                className="w-full h-full animate-spin-slow absolute inset-0"
                viewBox="0 0 100 100"
              >
                <path
                  d="M 12, 50 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  fill="none"
                  id="heroSealPath"
                />
                <text className="text-[9px] font-bold uppercase tracking-[0.25em] fill-bordeaux">
                  <textPath href="#heroSealPath" startOffset="0%">
                    {hero.sealText}
                  </textPath>
                </text>
              </svg>
              <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 bg-bordeaux rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
