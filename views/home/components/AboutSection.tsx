import type { AboutMosaicTile, HomePageData } from "../services/home.service";

interface AboutSectionProps {
  about: HomePageData["about"];
}

function MosaicTile({ tile }: { tile: AboutMosaicTile }) {
  return (
    <div className="group relative rounded-xl overflow-hidden shadow-luxury bg-white aspect-[4/3]">
      <img
        src={tile.src}
        alt={tile.alt}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
      />
      <div className="absolute bottom-3 left-4 text-xs font-semibold text-bordeaux bg-white/90 backdrop-blur-sm px-3 py-1 rounded">
        {tile.caption}
      </div>
    </div>
  );
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-14 sm:py-20 bg-cream-soft/60 border-y border-[#EADBDB]"
      id="atelier"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 order-2 lg:order-1">
          {about.leftTiles.map((tile) => (
            <MosaicTile key={tile.id} tile={tile} />
          ))}
        </div>

        <div className="lg:col-span-4 text-center px-2 sm:px-4 py-4 sm:py-8 order-1 lg:order-2">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-rose-vibrant">
            {about.eyebrow}
          </span>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-bordeaux uppercase mt-4 mb-6 leading-tight">
            {about.title}
          </h2>
          <p className="text-sm text-warm-neutral leading-relaxed mb-8">
            {about.description}
          </p>

          <div className="inline-flex flex-col items-center">
            <div className="w-16 h-16 rounded-full border border-bordeaux flex items-center justify-center p-1 mb-2 hover:scale-105 transition-transform">
              <span className="w-12 h-12 rounded-full bg-card-soft text-bordeaux flex items-center justify-center text-[10px] font-bold tracking-widest uppercase">
                {about.badgePercent}
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-widest text-bordeaux font-bold">
              {about.badgeTitle}
            </span>
            <span className="text-[10px] text-warm-neutral/70">
              {about.badgeSubtitle}
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 order-3">
          {about.rightTiles.map((tile) => (
            <MosaicTile key={tile.id} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
