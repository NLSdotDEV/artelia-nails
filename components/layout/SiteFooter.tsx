import Link from "next/link";
import { MapPin } from "lucide-react";
import type { SiteFooterData } from "@/services/site/site.service";

interface SiteFooterProps {
  footer: SiteFooterData;
}

export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer
      className="bg-footer-bordeaux text-blush-base pt-14 sm:pt-16 pb-10 sm:pb-12 border-t border-bordeaux-dark"
      id="contact"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 sm:pb-14 border-b border-white/10">
          <div>
            <span className="font-cinzel text-2xl font-bold tracking-[0.2em] text-white uppercase block mb-3">
              {footer.brand}
            </span>
            <p className="text-xs text-white/70 leading-relaxed mb-4">
              {footer.description}
            </p>
            <address className="not-italic text-xs text-white/80 space-y-1.5">
              {footer.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <a
                href={footer.mapsLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-gold-seal hover:text-white transition-colors pt-1"
              >
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{footer.mapsLink.label}</span>
              </a>
            </address>
          </div>

          <div>
            <h4 className="font-cinzel text-sm font-semibold uppercase tracking-widest text-gold-seal mb-4">
              {footer.hoursTitle}
            </h4>
            <ul className="text-xs space-y-2 text-white/80">
              {footer.hours.map((item) => (
                <li
                  key={item.days}
                  className={
                    item.isClosed
                      ? "flex justify-between text-white/50"
                      : "flex justify-between"
                  }
                >
                  <span>{item.days}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cinzel text-sm font-semibold uppercase tracking-widest text-gold-seal mb-4">
              {footer.navTitle}
            </h4>
            <ul className="text-xs space-y-2.5 text-white/80">
              {footer.navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    className="hover:text-white transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cinzel text-sm font-semibold uppercase tracking-widest text-gold-seal mb-4">
              {footer.conciergeTitle}
            </h4>
            <p className="text-xs text-white/70 mb-3 leading-relaxed">
              {footer.conciergeDescription}
            </p>
            <a
              className="block font-cinzel text-sm text-white font-bold hover:text-gold-seal transition-colors mb-1"
              href={
                footer.phoneLabel.replace(/[^\d+]/g, "")
                  ? `tel:${footer.phoneLabel.replace(/[^\d+]/g, "")}`
                  : footer.phoneHref
              }
            >
              {footer.phoneLabel}
            </a>
            <span className="text-[11px] text-white/60 block">
              {footer.email}
            </span>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>{footer.copyright}</p>
          <div className="flex space-x-6 text-[11px]">
            {footer.legalLinks.map((link) => (
              <a
                key={link.label}
                className="hover:text-white transition-colors"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
