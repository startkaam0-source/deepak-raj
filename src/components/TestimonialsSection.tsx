import { STUDIO_IMAGES } from '../data/images';
import { TESTIMONIALS_LEFT, TESTIMONIALS_RIGHT } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { SectionKicker } from './StudioPrimitives';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-16 lg:py-20">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center max-w-[560px] mx-auto reveal-up">
          <SectionKicker label="Testimonial" />
          <h2 className="mt-4 font-serif text-[34px] lg:text-[42px] leading-[1.18] font-medium text-ink">
            What Our Client Say
          </h2>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch reveal-up reveal-delay-1">
          {/* Left Column: 2 Blush Review Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {TESTIMONIALS_LEFT.map((item) => (
              <article
                key={item.id}
                className="flex-1 rounded-xl bg-blush border border-borderlight p-6 flex flex-col justify-between card-hover-lift"
              >
                <p className="text-[14px] leading-[1.65] text-ink/85">{item.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <SafeImage
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-white shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-serif text-[15px] font-semibold text-ink">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-ink/65">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Middle Column: Tall Central Portrait with 5-Star Pill Top-Left */}
          <div className="lg:col-span-4 relative rounded-xl overflow-hidden border border-borderlight min-h-[380px] lg:min-h-[450px]">
            <SafeImage
              src={STUDIO_IMAGES.pro_hm_testimonial_portrait}
              alt="Radiant bride with soft peach makeup and waves"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute top-4 left-4 bg-white/95 border border-borderlight rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5">
              <span className="text-terracotta text-[13px] tracking-tight" aria-hidden="true">
                ★★★★★
              </span>
              <span className="text-[12px] font-semibold text-ink tabular-nums">5.0</span>
            </div>
          </div>

          {/* Right Column: 2 Blush Review Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {TESTIMONIALS_RIGHT.map((item) => (
              <article
                key={item.id}
                className="flex-1 rounded-xl bg-blush border border-borderlight p-6 flex flex-col justify-between card-hover-lift"
              >
                <p className="text-[14px] leading-[1.65] text-ink/85">{item.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <SafeImage
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-white shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-serif text-[15px] font-semibold text-ink">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-ink/65">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
