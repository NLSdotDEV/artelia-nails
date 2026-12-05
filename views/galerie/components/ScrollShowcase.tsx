"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/services/ui/utils";
import type { GalerieLookItem } from "../services/galerie.service";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollShowcaseProps {
  looks: GalerieLookItem[];
}

type RevealVariant = "slide-left" | "curtain-zoom" | "slide-right" | "float-up";

const REVEAL_VARIANTS: RevealVariant[] = [
  "slide-left",
  "curtain-zoom",
  "slide-right",
  "float-up",
];

function getInitialCardVars(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case "slide-left":
      return { x: -96, opacity: 0.15, rotate: -3.5, scale: 0.93 };
    case "slide-right":
      return { x: 96, opacity: 0.15, rotate: 3.5, scale: 0.93 };
    case "curtain-zoom":
      return {
        clipPath: "inset(14% 8% 14% 8% round 16px)",
        scale: 0.9,
        opacity: 0.25,
      };
    case "float-up":
      return { y: 80, scale: 0.9, opacity: 0.15 };
  }
}

function getTargetCardVars(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case "slide-left":
    case "slide-right":
      return { x: 0, opacity: 1, rotate: 0, scale: 1 };
    case "curtain-zoom":
      return {
        clipPath: "inset(0% 0% 0% 0% round 16px)",
        scale: 1,
        opacity: 1,
      };
    case "float-up":
      return { y: 0, scale: 1, opacity: 1 };
  }
}

export function ScrollShowcase({ looks }: ScrollShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-showcase-row]");

        rows.forEach((row, index) => {
          const variant = REVEAL_VARIANTS[index % REVEAL_VARIANTS.length]!;
          const isEven = index % 2 === 0;
          const card = row.querySelector<HTMLElement>("[data-showcase-card]");
          const media = row.querySelector<HTMLElement>("[data-showcase-media]");
          const copy = row.querySelector<HTMLElement>("[data-showcase-copy]");

          if (card) {
            gsap.fromTo(card, getInitialCardVars(variant), {
              ...getTargetCardVars(variant),
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: "top 90%",
                end: "top 38%",
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            });
          }

          if (media) {
            gsap.fromTo(
              media,
              { yPercent: -7, scale: 1.1 },
              {
                yPercent: 7,
                scale: 1.02,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          if (copy) {
            gsap.fromTo(
              copy,
              {
                x: isEven ? 48 : -48,
                y: variant === "float-up" ? 36 : 0,
                opacity: 0.2,
              },
              {
                x: 0,
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: row,
                  start: "top 86%",
                  end: "top 44%",
                  scrub: 0.85,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });

        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Vitrine des créations Artélia"
      className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 pb-20 sm:pb-28 space-y-16 sm:space-y-24 overflow-hidden"
    >
      {looks.map((look, index) => {
        const isEven = index % 2 === 0;

        return (
          <article
            key={look.id}
            data-showcase-row
            className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center"
          >
            <div
              data-showcase-card
              className={cn(
                "md:col-span-7 rounded-2xl overflow-hidden bg-white p-2 sm:p-3 shadow-luxury border border-rose-accent/25 will-change-transform",
                !isEven && "md:order-2"
              )}
            >
              <div className="relative aspect-[4/5] sm:aspect-[5/4] rounded-xl overflow-hidden bg-card-soft">
                <img
                  data-showcase-media
                  src={look.src}
                  alt={look.alt}
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  className="w-full h-full object-cover will-change-transform"
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-bordeaux font-cinzel text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {look.indexLabel}
                </span>
              </div>
            </div>

            <div
              data-showcase-copy
              className={cn(
                "md:col-span-5 flex flex-col justify-center will-change-transform",
                isEven
                  ? "md:text-left md:items-start"
                  : "md:order-1 md:text-right md:items-end"
              )}
            >
              <Badge
                variant="secondary"
                className="bg-card-soft text-bordeaux border border-rose-accent/30 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 mb-3"
              >
                {look.category}
              </Badge>
              <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-bordeaux leading-snug">
                {look.title}
              </h2>
              <p className="text-xs sm:text-sm text-warm-neutral/85 mt-3 leading-relaxed max-w-md">
                {look.description}
              </p>
              <span
                className="mt-5 h-px w-16 bg-rose-accent/60"
                aria-hidden="true"
              />
            </div>
          </article>
        );
      })}
    </section>
  );
}
