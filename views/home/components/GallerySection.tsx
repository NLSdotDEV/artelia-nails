import type { HomePageData } from "../services/home.service";

interface GallerySectionProps {
  gallery: HomePageData["gallery"];
}

export function GallerySection({ gallery }: GallerySectionProps) {
  return (
    <section
      className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-16 sm:py-20 bg-[#F2DFE1]/40 border-t border-[#E8D1D3]"
      id="galerie"
    >
      <div className="text-center mb-12 sm:mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.35em] text-rose-vibrant block mb-2">
          {gallery.eyebrow}
        </span>
        <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-bordeaux uppercase tracking-tight">
          {gallery.title}
        </h2>
        <p className="text-xs sm:text-sm text-warm-neutral/80 mt-2 font-medium">
          {gallery.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {gallery.items.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-card-soft shadow-luxury"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bordeaux/70 via-transparent to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity flex items-end p-5 sm:p-6">
              <span className="text-white text-xs font-semibold uppercase tracking-wider">
                {item.caption}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 sm:mt-14 flex justify-center">
        <a
          className="group flex items-center gap-3"
          href={gallery.instagramCta.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-bordeaux flex items-center justify-center relative transition-all duration-300 group-hover:bg-bordeaux shrink-0">
            <span className="w-2 h-2 rounded-full bg-bordeaux group-hover:bg-white" />
            <span className="absolute inset-0 rounded-full border border-dashed border-bordeaux/50 animate-spin-slow" />
          </span>
          <span className="font-cinzel text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-bold text-bordeaux">
            {gallery.instagramCta.label}
          </span>
        </a>
      </div>
    </section>
  );
}
