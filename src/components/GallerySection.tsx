import { GALLERY_ITEMS } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const rowOne = GALLERY_ITEMS.filter((item) => item.row === 1);
  const rowTwo = GALLERY_ITEMS.filter((item) => item.row === 2);

  return (
    <section id="gallery" className="bg-white pb-20 lg:pb-24 pt-6">
      <div className="max-w-[1100px] mx-auto px-4 reveal-up">
        {/* Row 1: 3 Rounded Photos, First One Widest (6 + 3 + 3), 8px Gap */}
        <div className="grid grid-cols-12 gap-2">
          {rowOne.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(idx)}
              aria-label={`View ${item.title} in gallery lightbox`}
              className={`${item.colSpan} h-[220px] sm:h-[250px] lg:h-[270px] overflow-hidden rounded-xl border border-borderlight group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta`}
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 text-left">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-peach font-semibold">
                    {item.category}
                  </p>
                  <p className="font-serif text-[16px] text-white leading-tight">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Row 2: 2 Rounded Photos, Second One Much Wider (4 + 8), 8px Gap */}
        <div className="mt-2 grid grid-cols-12 gap-2">
          {rowTwo.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(rowOne.length + idx)}
              aria-label={`View ${item.title} in gallery lightbox`}
              className={`${item.colSpan} h-[220px] sm:h-[250px] lg:h-[270px] overflow-hidden rounded-xl border border-borderlight group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta`}
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 text-left">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-peach font-semibold">
                    {item.category}
                  </p>
                  <p className="font-serif text-[16px] text-white leading-tight">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
