import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { GaleriePageData } from "../services/galerie.service";

interface GalerieCtaBannerProps {
  ctaBanner: GaleriePageData["ctaBanner"];
}

export function GalerieCtaBanner({ ctaBanner }: GalerieCtaBannerProps) {
  return (
    <section className="bg-cream-soft/80 border-t border-[#EADBDB] py-16 sm:py-20 px-5 sm:px-8 lg:px-16 text-center">
      <div className="max-w-2xl mx-auto">
        {ctaBanner.eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-rose-vibrant block mb-3">
            {ctaBanner.eyebrow}
          </span>
        )}
        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-bordeaux uppercase tracking-tight">
          {ctaBanner.title}
        </h2>
        <p className="text-xs sm:text-sm text-warm-neutral/80 mt-3 mb-8 leading-relaxed">
          {ctaBanner.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="w-full sm:w-auto h-auto px-8 py-3.5 bg-bordeaux hover:bg-bordeaux-dark text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-full shadow-md"
          >
            <a
              href={ctaBanner.primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {ctaBanner.primaryCta.label}
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="w-full sm:w-auto h-auto px-8 py-3.5 border-bordeaux/40 bg-transparent text-bordeaux hover:bg-card-soft hover:text-bordeaux text-xs font-semibold uppercase tracking-[0.2em] rounded-full"
          >
            <Link href={ctaBanner.secondaryCta.href}>
              {ctaBanner.secondaryCta.label}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
