import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/services/ui/utils";
import type { HomePageData } from "../services/home.service";

interface BottomBannerCtaProps {
  bannerCta: HomePageData["bannerCta"];
}

function MandalaWatermark({ positionClass }: { positionClass: string }) {
  return (
    <div
      className={cn(
        "w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] opacity-25 pointer-events-none text-white",
        positionClass
      )}
      aria-hidden="true"
    >
      <svg fill="currentColor" viewBox="0 0 200 200">
        <circle
          cx="100"
          cy="100"
          fill="none"
          r="90"
          stroke="white"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="100"
          fill="none"
          r="70"
          stroke="white"
          strokeDasharray="4 4"
          strokeWidth="1.5"
        />
        <circle
          cx="100"
          cy="100"
          fill="none"
          r="50"
          stroke="white"
          strokeWidth="2"
        />
        <path
          d="M100 0 A100 100 0 0 1 200 100 A100 100 0 0 1 100 200 A100 100 0 0 1 0 100 A100 100 0 0 1 100 0 Z"
          fill="none"
          stroke="white"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function BottomBannerCta({ bannerCta }: BottomBannerCtaProps) {
  return (
    <section
      className="relative bg-banner-coral text-white pt-16 sm:pt-24 pb-20 sm:pb-28 px-5 sm:px-8 lg:px-16 overflow-hidden"
      id="reservation"
    >
      <MandalaWatermark positionClass="absolute -bottom-24 -left-24 sm:-bottom-28 sm:-left-28" />
      <MandalaWatermark positionClass="absolute -bottom-24 -right-24 sm:-bottom-28 sm:-right-28" />

      <div className="relative max-w-[1440px] mx-auto flex flex-col items-center">
        <div className="w-full flex justify-start sm:justify-center items-end gap-3 sm:gap-4 md:gap-5 mb-10 sm:mb-14 overflow-x-auto no-scrollbar pb-4 pt-8 px-2">
          {bannerCta.polaroidCards.map((card) => (
            <div
              key={card.id}
              className={cn(
                "fan-card shrink-0 w-24 h-28 sm:w-28 sm:h-36 md:w-32 md:h-40 rounded-2xl overflow-hidden bg-white shadow-xl p-1.5 transform",
                card.transformClass
              )}
            >
              <img
                src={card.src}
                alt={card.alt}
                loading="lazy"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          ))}
        </div>

        <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase text-center tracking-tight max-w-4xl leading-tight">
          {bannerCta.title}
        </h2>

        <p className="font-sans text-xs sm:text-sm text-white/90 text-center max-w-2xl mt-4 mb-5 font-light tracking-wide leading-relaxed">
          {bannerCta.description}
        </p>

        <Badge
          variant="outline"
          className="gap-2 bg-black/20 backdrop-blur-md px-4 py-1.5 rounded-full border-white/25 text-xs text-card-soft font-medium mb-7"
        >
          <span
            className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
            aria-hidden="true"
          />
          <span>{bannerCta.availabilityLabel}</span>
        </Badge>

        <Button
          asChild
          className="h-auto bg-white hover:bg-cream-soft text-bordeaux px-7 sm:px-8 py-4 rounded-full font-cinzel text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] shadow-xl hover:scale-105 transition-all"
        >
          <a
            href={bannerCta.bookingCta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span
              className="w-2.5 h-2.5 rounded-full bg-rose-vibrant"
              aria-hidden="true"
            />
            <span>{bannerCta.bookingCta.label}</span>
          </a>
        </Button>

        <span className="text-[11px] text-white/80 mt-3 tracking-wide text-center">
          {bannerCta.paymentMethodsNote}
        </span>
      </div>
    </section>
  );
}
