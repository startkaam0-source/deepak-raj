import { FormEvent, useEffect, useState } from 'react';
import { Calendar, Check, MapPin, Trash2, X } from 'lucide-react';
import { PRICING_PLANS } from '../data/studioData';
import { TerracottaButton } from './StudioPrimitives';

export interface SavedBooking {
  id: string;
  reference: string;
  packageId: string;
  packageTitle: string;
  packagePrice: string;
  deposit: string;
  location: 'In-Studio' | 'On-Location Venue';
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  createdAt: string;
}

const TIME_SLOTS = ['07:00 AM', '10:00 AM', '01:30 PM', '04:30 PM'];

interface BookingModalProps {
  initialPackageId?: string;
  initialMode?: 'book' | 'saved';
  savedBookings: SavedBooking[];
  onSaveBooking: (booking: SavedBooking) => void;
  onDeleteBooking: (id: string) => void;
  onClose: () => void;
}

export function BookingModal({
  initialPackageId,
  initialMode = 'book',
  savedBookings,
  onSaveBooking,
  onDeleteBooking,
  onClose,
}: BookingModalProps) {
  const [mode, setMode] = useState<'book' | 'saved'>(initialMode);
  const [packageId, setPackageId] = useState(
    initialPackageId || PRICING_PLANS[1].id
  );
  const [location, setLocation] = useState<'In-Studio' | 'On-Location Venue'>('In-Studio');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(null);

  const selectedPlan =
    PRICING_PLANS.find((plan) => plan.id === packageId) || PRICING_PLANS[0];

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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (!date) {
      setError('Please select a preferred date.');
      return;
    }

    setError('');
    const refNumber = `DR-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking: SavedBooking = {
      id: `${Date.now()}`,
      reference: refNumber,
      packageId: selectedPlan.id,
      packageTitle: selectedPlan.title,
      packagePrice: selectedPlan.price,
      deposit: selectedPlan.deposit,
      location,
      date,
      timeSlot,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onSaveBooking(newBooking);
    setConfirmed(newBooking);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-borderlight max-w-[680px] w-full overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-borderlight shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
              Studio Concierge
            </p>
            <h3 id="bookingModalTitle" className="font-serif text-[22px] font-medium text-ink">
              {mode === 'saved' ? 'Your Saved Inquiries' : 'Reserve Your Appointment'}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {savedBookings.length > 0 && !confirmed && (
              <div className="flex items-center gap-1 p-1 bg-cardgrey rounded-lg text-[12px]">
                <button
                  type="button"
                  onClick={() => setMode('book')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'book'
                      ? 'bg-white text-ink shadow-xs'
                      : 'text-ink/65 hover:text-ink'
                  }`}
                >
                  New Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => setMode('saved')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    mode === 'saved'
                      ? 'bg-white text-ink shadow-xs'
                      : 'text-ink/65 hover:text-ink'
                  }`}
                >
                  Saved ({savedBookings.length})
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="w-8 h-8 rounded-full border border-borderlight flex items-center justify-center text-ink hover:bg-blush cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {confirmed ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-full bg-blush border border-peach text-terracotta flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" strokeWidth={2.2} />
              </div>
              <h4 className="mt-4 font-serif text-[26px] font-medium text-ink">
                Inquiry Received
              </h4>
              <p className="mt-2 text-[14px] text-ink/75 max-w-[440px] mx-auto">
                Thank you, {confirmed.fullName}. Our studio concierge has logged your request for{' '}
                <span className="font-semibold text-ink">{confirmed.packageTitle}</span>.
              </p>

              <div className="mt-6 rounded-xl bg-blush border border-borderlight p-5 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div>
                  <p className="text-ink/60 text-[11px] uppercase tracking-[0.1em]">
                    Reference
                  </p>
                  <p className="font-semibold text-ink tabular-nums mt-0.5">
                    {confirmed.reference}
                  </p>
                </div>
                <div>
                  <p className="text-ink/60 text-[11px] uppercase tracking-[0.1em]">
                    Estimated Total
                  </p>
                  <p className="font-serif text-[18px] font-semibold text-ink tabular-nums">
                    {confirmed.packagePrice}
                  </p>
                </div>
                <div>
                  <p className="text-ink/60 text-[11px] uppercase tracking-[0.1em]">
                    Preferred Date &amp; Time
                  </p>
                  <p className="font-medium text-ink mt-0.5 tabular-nums">
                    {confirmed.date} · {confirmed.timeSlot}
                  </p>
                </div>
                <div>
                  <p className="text-ink/60 text-[11px] uppercase tracking-[0.1em]">
                    Session Location
                  </p>
                  <p className="font-medium text-ink mt-0.5">{confirmed.location}</p>
                </div>
              </div>

              <p className="mt-4 text-[12px] text-ink/60">
                A 30% booking deposit ({confirmed.deposit}) will be coordinated once availability is confirmed.
              </p>

              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(null);
                    setMode('saved');
                  }}
                  className="px-4 py-2 text-[13px] font-medium text-ink/80 hover:text-terracotta cursor-pointer"
                >
                  View Saved Inquiries
                </button>
                <TerracottaButton onClick={onClose}>Done</TerracottaButton>
              </div>
            </div>
          ) : mode === 'saved' ? (
            <div className="space-y-3">
              {savedBookings.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-serif text-[20px] text-ink">No saved inquiries yet</p>
                  <p className="mt-2 text-[13.5px] text-ink/65">
                    Reserve a bridal or styling session to keep your booking reference here.
                  </p>
                  <div className="mt-5">
                    <TerracottaButton onClick={() => setMode('book')}>
                      Create Inquiry
                    </TerracottaButton>
                  </div>
                </div>
              ) : (
                savedBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-xl border border-borderlight bg-blush p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-ink/65 tabular-nums">
                        <span className="font-semibold text-terracotta">
                          {booking.reference}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{booking.date} at {booking.timeSlot}</span>
                        <span aria-hidden="true">·</span>
                        <span>{booking.location}</span>
                      </div>
                      <h4 className="mt-1 font-serif text-[19px] font-medium text-ink">
                        {booking.packageTitle}
                      </h4>
                      <p className="text-[12.5px] text-ink/70 mt-0.5">
                        {booking.fullName} · {booking.email} · {booking.packagePrice}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteBooking(booking.id)}
                      aria-label={`Remove inquiry ${booking.reference}`}
                      className="self-start sm:self-center w-8 h-8 rounded-full border border-borderlight bg-white text-ink/65 hover:text-ink hover:border-ink/40 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Package Selection */}
              <div>
                <label
                  htmlFor="bookingPackage"
                  className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5"
                >
                  Service Package
                </label>
                <select
                  id="bookingPackage"
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="w-full rounded-lg border border-borderlight bg-white px-4 py-2.5 text-[14px] text-ink focus:outline-none focus:border-terracotta focus-visible:ring-2 focus-visible:ring-peach"
                >
                  {PRICING_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.title} — {plan.price} ({plan.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Location Segmented Control */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5">
                    Session Location
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-cardgrey rounded-lg border border-borderlight">
                    {(['In-Studio', 'On-Location Venue'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setLocation(option)}
                        className={`px-3 py-2 rounded-md text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          location === option
                            ? 'bg-white text-ink shadow-xs'
                            : 'text-ink/65 hover:text-ink'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
                        <span>{option === 'In-Studio' ? 'In-Studio' : 'On-Location'}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bookingDate"
                    className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <input
                      id="bookingDate"
                      type="date"
                      required
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-lg border border-borderlight bg-white px-4 py-2 text-[14px] text-ink focus:outline-none focus:border-terracotta focus-visible:ring-2 focus-visible:ring-peach tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5">
                  Preferred Time Slot
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2 px-3 rounded-lg border text-[12.5px] font-medium transition-colors cursor-pointer tabular-nums inline-flex items-center justify-center gap-1.5 ${
                        timeSlot === slot
                          ? 'bg-terracotta text-white border-terracotta'
                          : 'bg-white text-ink border-borderlight hover:border-peach'
                      }`}
                    >
                      <Calendar className="w-3 h-3 opacity-80" />
                      <span>{slot}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="bookingName"
                    className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="bookingName"
                    type="text"
                    required
                    placeholder="Ananya Verma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-lg border border-borderlight bg-white px-4 py-2 text-[14px] text-ink placeholder:text-ink/40 focus:outline-none focus:border-terracotta focus-visible:ring-2 focus-visible:ring-peach"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bookingPhone"
                    className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="bookingPhone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-borderlight bg-white px-4 py-2 text-[14px] text-ink placeholder:text-ink/40 focus:outline-none focus:border-terracotta focus-visible:ring-2 focus-visible:ring-peach tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bookingEmail"
                  className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="bookingEmail"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-borderlight bg-white px-4 py-2 text-[14px] text-ink placeholder:text-ink/40 focus:outline-none focus:border-terracotta focus-visible:ring-2 focus-visible:ring-peach"
                />
              </div>

              <div>
                <label
                  htmlFor="bookingNotes"
                  className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/70 mb-1.5"
                >
                  Event Details or Skin Notes (Optional)
                </label>
                <textarea
                  id="bookingNotes"
                  rows={2}
                  placeholder="Outfit colors, trial request, group size, or skin sensitivity notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-borderlight bg-white px-4 py-2 text-[14px] text-ink placeholder:text-ink/40 focus:outline-none focus:border-terracotta focus-visible:ring-2 focus-visible:ring-peach resize-none"
                />
              </div>

              {error && (
                <p className="text-[13px] text-[#B84A30] font-medium" role="alert">
                  {error}
                </p>
              )}

              <div className="pt-4 border-t border-borderlight flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[13px]">
                  <span className="text-ink/65">Package estimate: </span>
                  <span className="font-serif text-[20px] font-semibold text-ink tabular-nums">
                    {selectedPlan.price}
                  </span>
                  <span className="text-ink/60"> · Deposit {selectedPlan.deposit}</span>
                </div>
                <TerracottaButton type="submit">
                  Confirm Inquiry
                </TerracottaButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
