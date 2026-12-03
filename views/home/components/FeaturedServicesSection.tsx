import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/services/ui/utils";
import type {
  FeaturedServiceItem,
  HomePageData,
} from "../services/home.service";

interface FeaturedServicesSectionProps {
  services: HomePageData["services"];
}

function getTagClass(tone: FeaturedServiceItem["tagTone"]) {
  switch (tone) {
    case "bordeaux":
      return "bg-bordeaux text-white";
    case "gold":
      return "bg-gold-seal text-bordeaux";
    case "soft":
      return "bg-card-soft text-bordeaux";
    case "rose":
      return "bg-rose-accent/30 text-bordeaux";
  }
}

export function FeaturedServicesSection({
  services,
}: FeaturedServicesSectionProps) {
  return (
    <section
      className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-16 sm:py-24"
      id="prestations"
    >
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-rose-vibrant">
          {services.eyebrow}
        </span>
        <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-bordeaux tracking-tight mt-3 mb-4 uppercase">
          {services.title}
        </h2>
        <Separator className="w-16 h-0.5 bg-bordeaux mx-auto mb-4" />
        <p className="text-xs sm:text-sm text-warm-neutral/80 uppercase tracking-widest">
          {services.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8">
        {services.items.map((service) => (
          <Card
            key={service.id}
            className="bg-white rounded-xl overflow-hidden shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex flex-col group border-rose-accent/20 py-0 gap-0"
          >
            <div className="relative h-60 sm:h-64 overflow-hidden">
              <img
                src={service.src}
                alt={service.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <Badge
                className={cn(
                  "absolute top-3 right-3 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border-0",
                  getTagClass(service.tagTone)
                )}
              >
                {service.tag}
              </Badge>
            </div>

            <CardContent className="p-6 flex-1 flex flex-col justify-between bg-white">
              <div>
                <h3 className="font-cinzel font-bold text-base text-bordeaux mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-warm-neutral/80 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-rose-accent/15 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-warm-neutral/70 block">
                    {service.duration}
                  </span>
                  <span className="font-cinzel font-bold text-bordeaux text-base">
                    {service.price}
                  </span>
                </div>
                <a
                  className="text-xs uppercase tracking-wider font-bold text-rose-vibrant hover:text-bordeaux underline underline-offset-4 transition-colors"
                  href={service.bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Réserver
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
