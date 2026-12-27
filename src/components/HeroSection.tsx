import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/images';
import { CLIENT_AVATARS, SERVICES } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { TerracottaButton } from './StudioPrimitives';

interface HeroSectionProps {
  onOpenBooking: (packageId?: string) => void;
  onSelectService: (serviceId: string) => void;
  savedBookingsCount: number;
  onOpenMyBookings: () => void;
}

export function HeroSection({
  onOpenBooking,
  onSelectService,
  savedBookingsCount,
  onOpenMyBookings,
}: HeroSectionProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header id="home" className="hero-bg relative min-h-[700px] lg:h-[720px] w-full overflow-hidden">
      {/* Desktop Centered Navbar matching Stitch proposal */}
      <nav
        aria-label="Primary Navigation"
        className="relative z-30 max-w-[1100px] mx-auto pt-6 px-4 flex items-center justify-between md:justify-center gap-3"
      >
        {/* Mobile Brand Anchor */}
        <a
          href="#home"
          className="md:hidden inline-flex items-center gap-2.5 shrink-0"
          aria-label="Deepak Raj Home"
        >
          <span className="w-10 h-10 rounded-full bg-peach border border-white/80 flex items-center justify-center text-white font-serif font-semibold text-[14px] tracking-wide">
            DR
          </span>
          <span className="font-display font-semibold text-ink tracking-[0.06em] text-[18px] whitespace-nowrap">
            DEEPAK RAJ
          </span>
        </a>

        {/* Left Pill */}
        <div className="hidden md:flex bg-white/95 border border-borderlight rounded-full px-6 py-2.5 items-center gap-7 text-[13px] font-medium text-ink">
          <a href="#home" className="hover:text-terracotta transition-colors whitespace-nowrap shrink-0">
            Home
          </a>
          <a href="#about" className="hover:text-terracotta transition-colors whitespace-nowrap shrink-0">
            About
          </a>
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className="inline-flex items-center gap-1 hover:text-terracotta transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-52 z-40">
                <div className="bg-white border border-borderlight rounded-xl py-2 text-[13px] shadow-sm">
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        onSelectService(service.id);
                      }}
                      className="w-full text-left block px-4 py-2 hover:bg-blush hover:text-terracotta transition-colors cursor-pointer"
                    >
                      {service.title}
                    </button>
                  ))}
                  <div className="my-1 border-t border-borderlight" />
                  <a
                    href="#pricing"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 hover:bg-blush hover:text-terracotta transition-colors"
                  >
                    Pricing Plan
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center Round Peach DR Logo */}
        <a
          href="#home"
          aria-label="Deepak Raj Home"
          className="hidden md:flex w-11 h-11 rounded-full bg-peach border border-white/80 items-center justify-center text-white font-serif font-semibold text-[15px] tracking-wide shrink-0 hover:bg-terracotta transition-colors"
        >
          DR
        </a>

        {/* Right Pill */}
        <div className="hidden md:flex bg-white/95 border border-borderlight rounded-full px-6 py-2.5 items-center gap-7 text-[13px] font-medium text-ink">
          <a href="#footer-contact" className="hover:text-terracotta transition-colors whitespace-nowrap shrink-0">
            Contact
          </a>
          <a href="#gallery" className="hover:text-terracotta transition-colors whitespace-nowrap shrink-0">
            Blog
          </a>
          <a href="#faq" className="hover:text-terracotta transition-colors whitespace-nowrap shrink-0">
            FAQ
          </a>
          {savedBookingsCount > 0 && (
            <button
              type="button"
              onClick={onOpenMyBookings}
              className="text-terracotta font-semibold hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              Bookings ({savedBookingsCount})
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-10 h-10 rounded-full bg-white/95 border border-borderlight flex items-center justify-center text-ink shrink-0 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute inset-x-4 top-[76px] z-40 bg-white/98 border border-borderlight rounded-2xl p-5 shadow-lg">
          <div className="flex flex-col gap-3 text-[14px] font-medium text-ink">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-terracotta">
              Home
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-terracotta">
              About
            </a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-terracotta">
              Services
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-terracotta">
              Pricing Plan
            </a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-terracotta">
              Gallery &amp; Blog
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-terracotta">
              FAQ
            </a>
            <a href="#footer-contact" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-terracotta">
              Contact
            </a>
            {savedBookingsCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMyBookings();
                }}
                className="py-1.5 text-left text-terracotta font-semibold cursor-pointer"
              >
                My Bookings ({savedBookingsCount})
              </button>
            )}
            <div className="pt-2 border-t border-borderlight">
              <TerracottaButton
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full justify-between"
              >
                Get Started Now
              </TerracottaButton>
            </div>
          </div>
        </div>
      )}

      {/* Huge Peach Serif Brand Name */}
      <div className="hero-enter relative z-10 max-w-[1100px] mx-auto px-4 pt-8 md:pt-6 text-center select-none pointer-events-none">
        <h1 className="font-display font-semibold text-peach text-[clamp(3.3rem,8.5vw,7.625rem)] leading-[0.86] tracking-[0.02em] uppercase">
          DEEPAK RAJ
        </h1>
        <p className="mt-2 font-display text-terracotta text-[13px] md:text-[16px] tracking-[0.38em] md:tracking-[0.46em] uppercase font-semibold">
          HAIR &amp; MAKEUP
        </p>
      </div>

      {/* Center Cutout Portrait Overlapping in Front of Big Text */}
      <div className="hero-enter-delay relative md:absolute md:inset-x-0 md:bottom-0 z-20 flex justify-center pointer-events-none mt-4 md:mt-0">
        <SafeImage
          src={STUDIO_IMAGES.luminance_hero_woman}
          alt="Dewy pink makeup and loose updo portrait by Deepak Raj"
          className="hero-portrait-mask w-[300px] h-[380px] sm:w-[370px] sm:h-[465px] lg:w-[440px] lg:h-[545px] object-cover object-top"
        />
      </div>

      {/* Bottom Content Row (1100px centered): Glass Cards + CTA */}
      <div className="hero-enter-delay relative md:absolute md:inset-x-0 md:bottom-9 z-30 max-w-[1100px] mx-auto px-4 pb-8 md:pb-0 -mt-12 md:mt-0 flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4 pointer-events-none">
        {/* Bottom Left Glass Card */}
        <div className="glass-stat-card float-subtle pointer-events-auto w-full sm:w-[255px] lg:w-[270px] rounded-xl p-5 relative">
          <a
            href="#testimonials"
            aria-label="Read client stories"
            className="absolute top-4 right-4 w-7 h-7 rounded-full border border-ink/15 bg-white/70 flex items-center justify-center text-ink hover:bg-terracotta hover:text-white hover:border-terracotta transition-colors"
          >
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
          </a>
          <p className="font-serif text-[32px] lg:text-[34px] leading-none font-semibold text-terracotta tabular-nums">
            1500+
          </p>
          <p className="mt-2.5 text-[13px] leading-[1.45] text-ink/85">
            Helping Clients Feel Radiant, Confident, and Camera-Ready.
          </p>
          <div className="mt-4 flex items-center -space-x-2">
            {CLIENT_AVATARS.map((avatar, index) => (
              <SafeImage
                key={`left-avatar-${index}`}
                src={avatar.src}
                alt={avatar.alt}
                className="w-8 h-8 rounded-full object-cover border-2 border-white"
              />
            ))}
          </div>
        </div>

        {/* Bottom Right CTA + Glass Card */}
        <div className="flex flex-col items-stretch sm:items-end gap-3.5 pointer-events-auto">
          <div className="flex justify-center sm:justify-end">
            <TerracottaButton onClick={() => onOpenBooking()}>
              Get Started Now
            </TerracottaButton>
          </div>

          <div className="glass-stat-card w-full sm:w-[265px] lg:w-[285px] rounded-xl p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-serif text-[32px] lg:text-[34px] leading-none font-semibold text-terracotta tabular-nums">
                200+
              </p>
              <div className="flex items-center -space-x-2">
                {[...CLIENT_AVATARS].reverse().map((avatar, index) => (
                  <SafeImage
                    key={`right-avatar-${index}`}
                    src={avatar.src}
                    alt={avatar.alt}
                    className="w-7 h-7 rounded-full object-cover border-2 border-white"
                  />
                ))}
              </div>
            </div>
            <p className="mt-2.5 text-[13px] leading-[1.45] text-ink/85">
              Expertly Completed Bridal &amp; Editorial Looks for Happy Clients
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
