import { ArrowRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { SectionKicker } from './StudioPrimitives';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-blush py-20 lg:py-24">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center max-w-[650px] mx-auto reveal-up">
          <SectionKicker label="Our Services" />
          <h2 className="mt-4 font-serif text-[34px] lg:text-[42px] leading-[1.18] font-medium text-ink text-balance">
            Luxury Bridal Hair &amp; Makeup Experience
          </h2>
        </div>

        {/* 3 Stacked Cards (55% Photo Left, 45% Grey Panel Right) */}
        <div className="mt-10 lg:mt-12 flex flex-col gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="reveal-up card-hover-lift rounded-xl border border-white bg-white p-2.5 grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch"
            >
              <div className="lg:col-span-7 overflow-hidden rounded-lg h-[260px] sm:h-[320px] lg:h-[360px]">
                <SafeImage
                  src={service.mainImage}
                  alt={service.mainAlt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-5 rounded-lg bg-cardgrey p-6 lg:p-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-[26px] lg:text-[28px] font-medium text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink/75">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-borderlight">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/75 mb-3">
                      Core Features
                    </p>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-[13px] text-ink">
                      {service.features.map((feature) => (
                        <span key={feature} className="inline-flex items-center gap-1.5">
                          <span className="text-terracotta text-[11px]" aria-hidden="true">
                            ★
                          </span>
                          <span>{feature}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="mt-5 pt-4 border-t border-borderlight flex items-center gap-3 group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-md"
                >
                  <SafeImage
                    src={service.previewImage}
                    alt={service.previewAlt}
                    className="w-11 h-11 rounded-lg object-cover shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-ink group-hover:text-terracotta transition-colors">
                      {service.overviewTitle}
                    </p>
                    <p className="text-[12px] text-ink/65 truncate">
                      {service.overviewSubtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="ml-auto w-[18px] h-[18px] text-terracotta shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
