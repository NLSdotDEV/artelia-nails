import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/services/ui/utils";
import type { SiteHeaderData } from "@/services/site/site.service";

interface MainHeaderProps {
  header: SiteHeaderData;
  activePath?: "/" | "/galerie";
}

export function MainHeader({ header, activePath = "/" }: MainHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#F5E6E6]/95 backdrop-blur-md border-b border-[#E8D1D3]/80 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 h-18 sm:h-24 flex items-center justify-between gap-4">
        <Link
          className="flex flex-col group shrink-0"
          data-purpose="brand-logo"
          href="/"
        >
          <span className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-bold tracking-[0.22em] text-bordeaux uppercase leading-tight group-hover:opacity-90 transition-opacity">
            {header.brand}
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] font-medium text-warm-neutral/80 uppercase">
            {header.subtitle}
          </span>
        </Link>

        <nav
          aria-label="Navigation Principale"
          className="hidden md:flex items-center space-x-6 lg:space-x-10 text-xs lg:text-sm font-medium tracking-wider text-warm-neutral uppercase"
        >
          {header.navLinks.map((link) => {
            const isActive =
              (activePath === "/galerie" && link.href === "/galerie") ||
              (activePath === "/" && link.href === "/#accueil");

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-bordeaux",
                  isActive && "text-bordeaux font-semibold"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <Button
            asChild
            className="h-auto px-5 py-2.5 sm:px-7 sm:py-3 bg-bordeaux hover:bg-bordeaux-dark text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] rounded-full shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
          >
            <a
              href={header.cta.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {header.cta.label}
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
