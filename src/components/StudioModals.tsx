import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Clock, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  STUDIO_FILM_CHAPTERS,
  ServiceItem,
  UTILITY_CONTENT,
} from '../data/studioData';
import { SafeImage } from './SafeImage';
import { TerracottaButton } from './StudioPrimitives';

interface ModalBackdropProps {
  onClose: () => void;
  ariaLabelledBy: string;
  children: React.ReactNode;
  maxWidth?: string;
}

function ModalBackdrop({
  onClose,
  ariaLabelledBy,
  children,
  maxWidth = 'max-w-[680px]',
}: ModalBackdropProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`bg-white rounded-xl border border-borderlight ${maxWidth} w-full overflow-hidden max-h-[92vh] flex flex-col`}
      >
        {children}
      </div>
    </div>
  );
}

/* ==================== Studio Film / Walkthrough Modal ==================== */
interface VideoModalProps {
  onClose: () => void;
  onBookNow: () => void;
}

export function VideoModal({ onClose, onBookNow }: VideoModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const chapter = STUDIO_FILM_CHAPTERS[chapterIndex];

  const handlePrev = () => {
    setChapterIndex((prev) =>
      prev === 0 ? STUDIO_FILM_CHAPTERS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setChapterIndex((prev) =>
      prev === STUDIO_FILM_CHAPTERS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <ModalBackdrop onClose={onClose} ariaLabelledBy="videoModalTitle">
      <div className="flex items-center justify-between px-6 py-4 border-b border-borderlight shrink-0">
        <h3 id="videoModalTitle" className="font-serif text-[20px] font-medium text-ink">
          Inside Deepak Raj Studio
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="w-8 h-8 rounded-full border border-borderlight flex items-center justify-center text-ink hover:bg-blush cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 overflow-y-auto">
        <div className="relative rounded-lg overflow-hidden h-[300px] sm:h-[340px]">
          <SafeImage
            src={chapter.image}
            alt={chapter.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent flex flex-col items-center justify-end text-white text-center px-6 pb-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-peach">
              {chapter.subtitle}
            </span>
            <h4 className="mt-1 font-serif text-[24px] sm:text-[26px] leading-tight">
              {chapter.title}
            </h4>
            <p className="mt-2 text-[13.5px] text-white/90 max-w-[440px]">
              {chapter.description}
            </p>
          </div>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous studio chapter"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-ink flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next studio chapter"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-ink flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {STUDIO_FILM_CHAPTERS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setChapterIndex(idx)}
                aria-label={`View chapter ${idx + 1}: ${item.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === chapterIndex ? 'w-7 bg-terracotta' : 'w-2 bg-borderlight hover:bg-peach'
                }`}
              />
            ))}
          </div>
          <TerracottaButton
            onClick={() => {
              onClose();
              onBookNow();
            }}
          >
            Book Studio Visit
          </TerracottaButton>
        </div>
      </div>
    </ModalBackdrop>
  );
}

/* ==================== Service Detail Modal ==================== */
interface ServiceDetailModalProps {
  service: ServiceItem;
  onClose: () => void;
  onBookPackage: (packageId: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookPackage,
}: ServiceDetailModalProps) {
  return (
    <ModalBackdrop onClose={onClose} ariaLabelledBy="serviceModalTitle" maxWidth="max-w-[740px]">
      <div className="flex items-center justify-between px-6 py-4 border-b border-borderlight shrink-0">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
            Service Overview
          </p>
          <h3 id="serviceModalTitle" className="font-serif text-[22px] font-medium text-ink">
            {service.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="w-8 h-8 rounded-full border border-borderlight flex items-center justify-center text-ink hover:bg-blush cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="rounded-xl overflow-hidden border border-borderlight h-[230px] md:h-[260px]">
            <SafeImage
              src={service.mainImage}
              alt={service.mainAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-xl bg-blush border border-borderlight p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.1em] text-ink/65">
                Starting Rate
              </p>
              <p className="font-serif text-[24px] font-semibold text-ink tabular-nums">
                {service.priceStarting}
              </p>
            </div>
            <div className="text-right">
              <p className="inline-flex items-center gap-1 text-[12px] text-ink/75">
                <Clock className="w-3.5 h-3.5 text-terracotta" />
                <span>{service.duration}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between gap-5">
          <div>
            <p className="text-[14px] leading-[1.65] text-ink/80">
              {service.fullDescription}
            </p>
            <div className="mt-5 pt-4 border-t border-borderlight">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-ink/65 mb-3">
                What’s Included
              </p>
              <ul className="space-y-2.5">
                {service.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-[13.5px] text-ink/85">
                    <span className="w-5 h-5 rounded-full bg-blush text-terracotta flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-borderlight">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[13px] font-medium text-ink/75 hover:text-ink cursor-pointer"
            >
              Close
            </button>
            <TerracottaButton
              onClick={() => {
                onClose();
                onBookPackage(service.recommendedPackageId);
              }}
            >
              Reserve This Service
            </TerracottaButton>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}

/* ==================== Gallery Lightbox Modal ==================== */
interface GalleryLightboxProps {
  index: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({
  index,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  const item = GALLERY_ITEMS[index];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        onChangeIndex(index === 0 ? GALLERY_ITEMS.length - 1 : index - 1);
      }
      if (event.key === 'ArrowRight') {
        onChangeIndex(index === GALLERY_ITEMS.length - 1 ? 0 : index + 1);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [index, onChangeIndex, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-footerbg/92 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery viewer"
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => onChangeIndex(index === 0 ? GALLERY_ITEMS.length - 1 : index - 1)}
        aria-label="Previous gallery image"
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="max-w-[900px] w-full flex flex-col items-center">
        <div className="w-full max-h-[72vh] rounded-xl overflow-hidden border border-white/15 bg-ink">
          <SafeImage
            src={item.src}
            alt={item.alt}
            className="w-full max-h-[72vh] object-contain mx-auto"
          />
        </div>
        <div className="mt-4 w-full flex items-center justify-between text-white px-1">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-peach font-semibold">
              {item.category}
            </p>
            <h4 className="font-serif text-[20px]">{item.title}</h4>
          </div>
          <span className="text-[13px] text-white/75 tabular-nums">
            {index + 1} / {GALLERY_ITEMS.length}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChangeIndex(index === GALLERY_ITEMS.length - 1 ? 0 : index + 1)}
        aria-label="Next gallery image"
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

/* ==================== Utility / Info Modal ==================== */
interface UtilityInfoModalProps {
  utilityKey: string;
  onClose: () => void;
  onOpenContact: () => void;
}

export function UtilityInfoModal({
  utilityKey,
  onClose,
  onOpenContact,
}: UtilityInfoModalProps) {
  const info = UTILITY_CONTENT[utilityKey] || UTILITY_CONTENT.privacy;

  return (
    <ModalBackdrop onClose={onClose} ariaLabelledBy="utilityModalTitle" maxWidth="max-w-[540px]">
      <div className="flex items-center justify-between px-6 py-4 border-b border-borderlight">
        <h3 id="utilityModalTitle" className="font-serif text-[21px] font-medium text-ink">
          {info.title}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="w-8 h-8 rounded-full border border-borderlight flex items-center justify-center text-ink hover:bg-blush cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-6 space-y-4">
        {info.body.map((paragraph) => (
          <p key={paragraph} className="text-[14px] leading-[1.65] text-ink/80">
            {paragraph}
          </p>
        ))}
        <div className="pt-4 border-t border-borderlight flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-[13px] font-medium text-ink/75 hover:text-ink cursor-pointer"
          >
            Close
          </button>
          <TerracottaButton
            onClick={() => {
              onClose();
              onOpenContact();
            }}
          >
            Contact Concierge
          </TerracottaButton>
        </div>
      </div>
    </ModalBackdrop>
  );
}
