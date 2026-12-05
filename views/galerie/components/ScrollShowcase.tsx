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

function AlternatingLookRow({
  look,
  index,
}: {
  look: GalerieLookItem;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <article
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
}

function animateShowcaseRow(
  row: HTMLElement,
  index: number,
  refreshPriority = 0
) {
  const isFromLeft = index % 2 === 0;
  const card = row.querySelector<HTMLElement>("[data-showcase-card]");
  const media = row.querySelector<HTMLElement>("[data-showcase-media]");
  const copy = row.querySelector<HTMLElement>("[data-showcase-copy]");

  if (card) {
    gsap.fromTo(
      card,
      {
        x: isFromLeft ? -90 : 90,
        opacity: 0.2,
        rotate: isFromLeft ? -3 : 3,
        scale: 0.94,
      },
      {
        x: 0,
        opacity: 1,
        rotate: 0,
        scale: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: row,
          start: "top 90%",
          end: "top 40%",
          scrub: 0.8,
          refreshPriority,
          invalidateOnRefresh: true,
        },
      }
    );
  }

  if (media) {
    gsap.fromTo(
      media,
      { yPercent: -6, scale: 1.08 },
      {
        yPercent: 6,
        scale: 1.02,
        ease: "none",
        scrollTrigger: {
          trigger: row,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          refreshPriority,
          invalidateOnRefresh: true,
        },
      }
    );
  }

  if (copy) {
    gsap.fromTo(
      copy,
      {
        x: isFromLeft ? 48 : -48,
        opacity: 0.25,
      },
      {
        x: 0,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: row,
          start: "top 85%",
          end: "top 45%",
          scrub: 0.8,
          refreshPriority,
          invalidateOnRefresh: true,
        },
      }
    );
  }
}

export function ScrollShowcase({ looks }: ScrollShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstSectionRef = useRef<HTMLElement>(null);
  const horizontalWrapperRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const lastSectionRef = useRef<HTMLElement>(null);

  const firstRows = looks.slice(0, 2);
  const horizontalLooks = looks.slice(2, 5);
  const lastRows = looks.slice(5);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const firstSectionRows = firstSectionRef.current
          ? gsap.utils.toArray<HTMLElement>(
              "[data-showcase-row]",
              firstSectionRef.current
            )
          : [];

        firstSectionRows.forEach((row, index) => {
          animateShowcaseRow(row, index, 2);
        });

        const wrapper = horizontalWrapperRef.current;
        const track = horizontalTrackRef.current;

        if (wrapper && track) {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - wrapper.clientWidth);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              pin: true,
              scrub: 1,
              start: "top 110px",
              end: () => `+=${Math.max(getDistance(), 400)}`,
              refreshPriority: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        }

        const lastSectionRows = lastSectionRef.current
          ? gsap.utils.toArray<HTMLElement>(
              "[data-showcase-row]",
              lastSectionRef.current
            )
          : [];

        lastSectionRows.forEach((row, index) => {
          animateShowcaseRow(row, index + firstRows.length, 0);
        });

        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="pb-20 sm:pb-28">
      <section
        ref={firstSectionRef}
        aria-label="Vitrine des créations Artélia — partie 1"
        className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 space-y-16 sm:space-y-24 overflow-hidden"
      >
        {firstRows.map((look, index) => (
          <AlternatingLookRow key={look.id} look={look} index={index} />
        ))}
      </section>

      {horizontalLooks.length > 0 && (
        <section
          ref={horizontalWrapperRef}
          aria-label="Défilé horizontal au scroll"
          className="my-16 sm:my-24 py-10 sm:py-14 overflow-hidden"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 mb-6 sm:mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-rose-vibrant block mb-1.5">
                Défilé d&apos;Atelier
              </span>
              <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-bordeaux uppercase tracking-tight">
                L&apos;Instant Couture
              </h2>
            </div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-warm-neutral/70 font-medium hidden sm:inline">
              Continuez à défiler →
            </span>
          </div>

          <div
            ref={horizontalTrackRef}
            className="flex gap-6 sm:gap-8 lg:gap-10 px-5 sm:px-8 lg:px-16 w-max will-change-transform"
          >
            {horizontalLooks.map((look) => (
              <article
                key={look.id}
                className="w-[78vw] sm:w-[54vw] md:w-[42vw] lg:w-[32vw] max-w-[440px] shrink-0 rounded-2xl overflow-hidden bg-white p-2.5 sm:p-3 shadow-luxury border border-rose-accent/25 flex flex-col"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-card-soft">
                  <img
                    src={look.src}
                    alt={look.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-bordeaux font-cinzel text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {look.indexLabel}
                  </span>
                </div>
                <div className="pt-4 pb-2 px-2">
                  <Badge
                    variant="secondary"
                    className="bg-card-soft text-bordeaux border border-rose-accent/30 text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 mb-2"
                  >
                    {look.category}
                  </Badge>
                  <h3 className="font-cinzel text-lg sm:text-xl font-bold text-bordeaux leading-snug">
                    {look.title}
                  </h3>
                  <p className="text-xs text-warm-neutral/85 mt-1.5 leading-relaxed line-clamp-2">
                    {look.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section
        ref={lastSectionRef}
        aria-label="Vitrine des créations Artélia — partie 2"
        className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16 space-y-16 sm:space-y-24 overflow-hidden"
      >
        {lastRows.map((look, index) => (
          <AlternatingLookRow
            key={look.id}
            look={look}
            index={index + firstRows.length}
          />
        ))}
      </section>
    </div>
  );
}
