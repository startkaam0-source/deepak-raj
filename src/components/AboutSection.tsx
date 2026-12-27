import { Play } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/images';
import { SafeImage } from './SafeImage';
import { SectionKicker, TerracottaButton } from './StudioPrimitives';

interface AboutSectionProps {
  onOpenVideo: () => void;
}

export function AboutSection({ onOpenVideo }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1100px] mx-auto px-4">
        {/* Top Right-Offset Large Serif Paragraph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start reveal-up">
          <div className="lg:col-span-3 pt-2">
            <SectionKicker label="About Studio" />
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-serif text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.24] font-normal text-ink text-balance">
              Your signature transformation starts right here with bespoke bridal artistry, luxury hairstyling, and an effortless studio experience.
            </h2>
          </div>
        </div>

        {/* Bottom 3-Part Row: Button | Photo Collage | Stats Card */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Discover More */}
          <div className="lg:col-span-3 flex flex-col justify-between reveal-up">
            <div>
              <TerracottaButton href="#process">
                Discover More
              </TerracottaButton>
            </div>
            <p className="text-[13px] leading-[1.6] text-ink/70 mt-6 lg:mt-8">
              Tailored bridal artistry, luminous skin prep, and signature hairstyling crafted for timeless radiance.
            </p>
          </div>

          {/* Middle: Photo Collage (1 Large + 2 Small + Round Play Button) */}
          <div className="lg:col-span-5 relative grid grid-cols-12 gap-3 h-[280px] sm:h-[300px] reveal-up reveal-delay-1">
            <div className="col-span-7 h-full overflow-hidden rounded-xl border border-borderlight">
              <SafeImage
                src={STUDIO_IMAGES.pro_hm_about_studio}
                alt="Deepak Raj luxury hair and makeup studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-3 h-full">
              <div className="overflow-hidden rounded-xl border border-borderlight">
                <SafeImage
                  src={STUDIO_IMAGES.pro_hm_about_makeup}
                  alt="Luminous peach blush makeup application"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-borderlight">
                <SafeImage
                  src={STUDIO_IMAGES.pro_hm_about_tools}
                  alt="Luxury makeup brushes and hairstyling tools"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Center Play Button */}
            <button
              type="button"
              onClick={onOpenVideo}
              aria-label="Play studio film"
              className="absolute left-[54%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-borderlight text-terracotta flex items-center justify-center hover:scale-105 hover:bg-blush transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <Play className="w-5 h-5 fill-terracotta ml-0.5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Right: Bordered Card with Description & 2 Split Stats */}
          <div className="lg:col-span-4 rounded-xl border border-borderlight bg-white p-7 flex flex-col justify-between reveal-up reveal-delay-2">
            <p className="text-[14px] leading-[1.65] text-ink/80">
              Enjoy personalized hair and makeup services tailored to enhance your natural features, hold all day, and photograph timelessly.
            </p>
            <div className="mt-6 pt-6 border-t border-borderlight grid grid-cols-2 gap-5 relative">
              <div className="pr-3 border-r border-borderlight">
                <p className="font-serif text-[30px] lg:text-[32px] leading-none font-semibold text-ink tabular-nums">
                  12+ Yrs
                </p>
                <p className="mt-2 text-[12px] leading-[1.45] text-ink/70">
                  Master Artistry &amp; Bridal Experience
                </p>
              </div>
              <div className="pl-1">
                <p className="font-serif text-[30px] lg:text-[32px] leading-none font-semibold text-ink tabular-nums">
                  98%
                </p>
                <p className="mt-2 text-[12px] leading-[1.45] text-ink/70">
                  Our happy Clients worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
