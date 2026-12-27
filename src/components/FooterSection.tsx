import { FormEvent, useState } from 'react';
import { WORKING_HOURS } from '../data/studioData';

interface FooterSectionProps {
  onOpenUtility: (key: string) => void;
  onOpenContact: () => void;
}

const NEWSLETTER_KEY = 'deepak_raj_newsletter_email';

export function FooterSection({ onOpenUtility, onOpenContact }: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribedEmail(trimmed);
    setEmail('');
    try {
      localStorage.setItem(NEWSLETTER_KEY, trimmed);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <footer id="footer-contact" className="bg-footerbg text-white pt-16 lg:pt-20 pb-8">
      <div className="max-w-[1100px] mx-auto px-4">
        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-14 lg:pb-16 border-b border-white/15">
          {/* Col 1: Newsletter */}
          <div className="md:col-span-5 md:pr-6">
            <h3 className="font-serif text-[24px] lg:text-[26px] leading-[1.25] font-normal text-white">
              Subscribe to our newsletter.
            </h3>
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2" noValidate>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-2.5 text-[13px] text-white placeholder:text-white/55 focus:outline-none focus:border-peach focus-visible:ring-2 focus-visible:ring-peach"
              />
              <button
                type="submit"
                className="btn-terracotta rounded-full px-5 py-2.5 text-[13px] font-semibold text-white shrink-0 whitespace-nowrap cursor-pointer"
              >
                Subscribe Now
              </button>
            </form>
            {error && (
              <p className="mt-2.5 text-[12px] text-[#FF9B85]" role="alert">
                {error}
              </p>
            )}
            {subscribedEmail && !error && (
              <p className="mt-2.5 text-[12px] text-peach">
                Thank you for subscribing to Deepak Raj studio updates ({subscribedEmail}).
              </p>
            )}
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/60 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-[13.5px] text-white/85">
              <li>
                <a href="#home" className="hover:text-peach transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-peach transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-peach transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-peach transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-peach transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Utility Pages */}
          <div className="md:col-span-2">
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/60 mb-4">
              Utility Pages
            </h4>
            <ul className="space-y-2.5 text-[13.5px] text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenUtility('career')}
                  className="hover:text-peach transition-colors cursor-pointer"
                >
                  Career
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenUtility('licence')}
                  className="hover:text-peach transition-colors cursor-pointer"
                >
                  Licence
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenUtility('password')}
                  className="hover:text-peach transition-colors cursor-pointer"
                >
                  Password
                </button>
              </li>
              <li>
                <a href="#home" className="hover:text-peach transition-colors">
                  Back to Top
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Working Time */}
          <div className="md:col-span-3">
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/60 mb-4">
              Working Time
            </h4>
            <ul className="space-y-2 text-[13px] text-white/85 tabular-nums">
              {WORKING_HOURS.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant White Serif Brand Name Across Full Width */}
        <div className="py-10 lg:py-12 text-center select-none">
          <p className="font-display font-semibold text-white text-[clamp(3rem,8.5vw,7.625rem)] leading-[0.86] tracking-[0.02em] uppercase">
            DEEPAK RAJ
          </p>
          <p className="mt-3 font-display text-white/75 text-[12px] md:text-[15px] tracking-[0.38em] md:tracking-[0.46em] uppercase font-semibold">
            HAIR &amp; MAKEUP
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-white/65">
          <p>© Copyright 2026 DEEPAK RAJ HAIR &amp; MAKEUP</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenUtility('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenUtility('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
