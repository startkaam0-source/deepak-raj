import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/images';
import { FAQ_ITEMS } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { SectionKicker, TerracottaButton } from './StudioPrimitives';

interface FaqSectionProps {
  onOpenContact: () => void;
}

export function FaqSection({ onOpenContact }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center max-w-[580px] mx-auto reveal-up">
          <SectionKicker label="FAQ" />
          <h2 className="mt-4 font-serif text-[34px] lg:text-[42px] leading-[1.18] font-medium text-ink">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 40% (5 cols): Photo + Serif Heading + Contact Us Button */}
          <div className="lg:col-span-5 reveal-up">
            <div className="rounded-xl overflow-hidden border border-borderlight h-[290px] sm:h-[330px]">
              <SafeImage
                src={STUDIO_IMAGES.luminance_faq_photo}
                alt="Deepak Raj studio preparation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <h3 className="mt-6 font-serif text-[26px] lg:text-[28px] leading-[1.25] font-medium text-ink">
              Do You Have Any Questions?
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-ink/75">
              Reach out to our studio concierge for bespoke bridal timelines, skin prep advice, or group bookings.
            </p>
            <div className="mt-5">
              <TerracottaButton onClick={onOpenContact}>
                Contact Us
              </TerracottaButton>
            </div>
          </div>

          {/* Right 60% (7 cols): 6 Bordered Accordion Rows, First Open */}
          <div className="lg:col-span-7 flex flex-col gap-3 reveal-up reveal-delay-1" id="faqAccordion">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`faq-item rounded-xl border border-borderlight bg-white px-5 sm:px-6 py-4 transition-colors ${
                    isOpen ? 'is-open border-peach/80' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="faq-trigger w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-md"
                  >
                    <span className="font-serif text-[17px] sm:text-[19px] font-medium text-ink leading-snug">
                      {item.question}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={2.2} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={2.2} />
                      )}
                    </span>
                  </button>
                  <div className="faq-body">
                    <div className="faq-inner">
                      <p className="pt-3 text-[13.5px] leading-[1.65] text-ink/75">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
