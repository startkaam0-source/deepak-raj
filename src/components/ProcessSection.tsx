import { useState } from 'react';
import { PROCESS_GRID } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { SectionKicker } from './StudioPrimitives';

export function ProcessSection() {
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);

  return (
    <section id="process" className="bg-white py-16 lg:py-20">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="text-center max-w-[620px] mx-auto reveal-up">
          <SectionKicker label="Working Process" />
          <h2 className="mt-4 font-serif text-[34px] lg:text-[42px] leading-[1.18] font-medium text-ink text-balance">
            A mindful approach to timeless beauty
          </h2>
        </div>

        {/* 4 Columns x 2 Rows Equal Cells, 12px Gap */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 reveal-up reveal-delay-1">
          {PROCESS_GRID.map((item) => {
            if (item.type === 'photo' && item.image) {
              return (
                <div
                  key={item.id}
                  className="h-[240px] lg:h-[255px] rounded-xl overflow-hidden border border-borderlight card-hover-lift"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt || 'Studio process photography'}
                    className={`w-full h-full object-cover ${item.objectPosition || ''}`}
                    loading="lazy"
                  />
                </div>
              );
            }

            const isSelected = selectedStepId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedStepId(isSelected ? null : item.id)}
                className={`h-[240px] lg:h-[255px] rounded-xl border p-6 flex flex-col justify-between text-left card-hover-lift transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                  isSelected
                    ? 'bg-blush border-peach'
                    : 'bg-cardgrey border-borderlight hover:border-peach/70'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[12px] font-semibold tracking-[0.08em] text-ink/65 uppercase tabular-nums">
                    {item.stepLabel}
                  </span>
                  {item.duration && isSelected && (
                    <span className="text-[11px] font-semibold text-terracotta tabular-nums">
                      {item.duration}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-serif text-[22px] font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.5] text-ink/75">
                    {isSelected ? item.detail : item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
