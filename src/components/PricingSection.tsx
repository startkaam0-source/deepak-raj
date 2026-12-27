import { PRICING_PLANS, PricingPlan } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { SectionKicker } from './StudioPrimitives';

interface PricingSectionProps {
  activePlanId: string;
  onSetActivePlan: (planId: string) => void;
  onBookPlan: (plan: PricingPlan) => void;
}

export function PricingSection({
  activePlanId,
  onSetActivePlan,
  onBookPlan,
}: PricingSectionProps) {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-borderlight pb-8 reveal-up">
          <div>
            <SectionKicker label="Service Pricing" />
          </div>
          <h2 className="font-serif text-[34px] lg:text-[42px] leading-none font-medium text-ink">
            Service Pricing Plan
          </h2>
        </div>

        <div className="mt-6 flex flex-col gap-3 reveal-up reveal-delay-1" id="pricingList">
          {PRICING_PLANS.map((plan) => {
            const isActive = activePlanId === plan.id;

            return (
              <div
                key={plan.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => onSetActivePlan(plan.id)}
                onFocus={() => onSetActivePlan(plan.id)}
                onClick={() => onBookPlan(plan)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onBookPlan(plan);
                  }
                }}
                aria-label={`Select ${plan.title} for ${plan.price}`}
                className={`pricing-row relative rounded-xl border border-borderlight px-5 sm:px-7 py-6 grid grid-cols-12 items-center gap-y-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                  isActive ? 'is-active' : ''
                }`}
              >
                <span className="col-span-3 sm:col-span-2 text-[14px] font-semibold pricing-muted text-ink/60 tabular-nums">
                  {plan.index}
                </span>

                <div className="col-span-9 sm:col-span-5">
                  <h3 className="font-serif text-[21px] sm:text-[24px] font-medium leading-snug">
                    {plan.title}
                  </h3>
                  <p className="mt-1 text-[13px] pricing-muted text-ink/70 text-balance">
                    {plan.description}
                  </p>
                </div>

                <div className="hidden sm:block sm:col-span-3 relative h-6">
                  <div className="pricing-floating-card absolute right-4 top-1/2 w-[125px] h-[148px] rounded-xl overflow-hidden border-2 border-white z-20 shadow-md">
                    <SafeImage
                      src={plan.image}
                      alt={plan.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="col-span-12 sm:col-span-2 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1 pt-2 sm:pt-0">
                  <span className="sm:hidden text-[12px] font-medium pricing-muted text-ink/65">
                    Tap to reserve · {plan.duration}
                  </span>
                  <div className="text-right font-serif text-[26px] sm:text-[30px] font-semibold tabular-nums leading-none">
                    {plan.price}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
