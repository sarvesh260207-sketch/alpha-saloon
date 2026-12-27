import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  ALL_BOOKABLE_SERVICES,
  CHROMEPET_SALON,
  type ServiceDivision,
} from '../data/salonData';

interface BookingSectionProps {
  preselectedService: string;
  preselectedDivision: ServiceDivision;
}

interface SavedRequest {
  referenceId: string;
  guestType: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'alpha_chromepet_last_request';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingSection({
  preselectedService,
  preselectedDivision,
}: BookingSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [guestType, setGuestType] = useState<'Women' | 'Men' | 'Bridal'>(
    preselectedDivision === 'men'
      ? 'Men'
      : preselectedDivision === 'bridal'
      ? 'Bridal'
      : 'Women'
  );
  const [service, setService] = useState(preselectedService || ALL_BOOKABLE_SERVICES[0]);
  const [date, setDate] = useState(getTodayIso());
  const [time, setTime] = useState(CHROMEPET_SALON.timeSlots[2] || CHROMEPET_SALON.timeSlots[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<SavedRequest | null>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      return cached ? (JSON.parse(cached) as SavedRequest) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmittedRequest(null);
      setStep(1);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDivision === 'men') setGuestType('Men');
    else if (preselectedDivision === 'bridal') setGuestType('Bridal');
    else setGuestType('Women');
  }, [preselectedDivision]);

  const validateFinalForm = (): string | null => {
    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (!service.trim()) {
      return 'Please select a service.';
    }
    if (!date || date < getTodayIso()) {
      return 'Please choose today or a future date.';
    }
    if (!time) {
      return 'Please select a preferred time slot.';
    }
    if (cleanName.length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (digits.length < 10 || digits.length > 15) {
      return 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    return null;
  };

  const buildWhatsAppUrl = (req?: SavedRequest | null) => {
    const target = req || {
      referenceId: '',
      guestType,
      name: name.trim() || 'Guest',
      phone: phone.trim() || 'Not specified',
      service,
      date,
      time,
      notes: notes.trim(),
    };

    const lines = [
      `Hello Alpha Unisex Beauty Salon (Chromepet),`,
      target.referenceId
        ? `I would like to confirm my appointment request (${target.referenceId}):`
        : 'I would like to request an appointment:',
      `Category: ${target.guestType}`,
      `Name: ${target.name}`,
      `Phone: ${target.phone}`,
      `Service: ${target.service}`,
      `Preferred Date: ${target.date}`,
      `Preferred Time: ${target.time}`,
      target.notes ? `Additional Requirements: ${target.notes}` : '',
    ].filter(Boolean);

    return `https://wa.me/${CHROMEPET_SALON.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const validationError = validateFinalForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const record: SavedRequest = {
      referenceId: `ALP-${randomCode}`,
      guestType,
      name: name.trim(),
      phone: phone.trim(),
      service,
      date,
      time,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }
    setSubmittedRequest(record);
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setStep(1);
    setNotes('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="book" className="py-20 lg:py-28 bg-[#0E1E33] text-[#F7F5F2]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#C48F5A] font-medium mb-3">
                Appointment Funnel · Chromepet
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#F7F5F2] font-normal">
                Book Your <span className="italic text-[#C48F5A]">Appointment</span>
              </h2>
            </div>

            <p className="text-base text-[#F7F5F2]/80 leading-[1.72]">
              Select your category, preferred service, date, and chair time below, then send your
              request directly via WhatsApp or confirm by calling reception.
            </p>

            <div className="p-6 bg-[#24160F] border border-[#C48F5A]/30 space-y-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[#C48F5A] font-medium">
                Chromepet Reception Desk
              </p>
              <p className="font-serif text-2xl tabular-nums">{CHROMEPET_SALON.phoneDisplay}</p>
              <p className="text-xs text-[#F7F5F2]/75 leading-relaxed">
                {CHROMEPET_SALON.address}
              </p>
              <p className="text-xs text-[#C48F5A] tabular-nums pt-1">
                {CHROMEPET_SALON.hoursDisplay}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0A0A0C] border border-[#C48F5A]/25 p-7 sm:p-10">
            {submittedRequest ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3 pb-5 border-b border-[#F7F5F2]/14">
                  <CheckCircle2 className="w-6 h-6 text-[#C48F5A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#C48F5A] font-medium">
                      Request Prepared · Pending Salon Confirmation
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#F7F5F2] font-normal">
                      Thank you, {submittedRequest.name}.
                    </h3>
                    <p className="mt-2 text-sm text-[#F7F5F2]/75 leading-relaxed">
                      Your slot is awaiting confirmation—tap below to send this request to our Chromepet desk on WhatsApp or call us directly.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm py-2">
                  <div>
                    <dt className="text-xs text-[#F7F5F2]/55">Request Reference</dt>
                    <dd className="font-medium text-[#C48F5A] tabular-nums mt-0.5">
                      {submittedRequest.referenceId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#F7F5F2]/55">Category &amp; Status</dt>
                    <dd className="font-medium text-[#F7F5F2] mt-0.5">
                      {submittedRequest.guestType} · Pending Confirmation
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#F7F5F2]/55">Selected Service</dt>
                    <dd className="font-medium text-[#F7F5F2] mt-0.5">
                      {submittedRequest.service}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#F7F5F2]/55">Preferred Date &amp; Time</dt>
                    <dd className="font-medium text-[#F7F5F2] tabular-nums mt-0.5">
                      {submittedRequest.date} at {submittedRequest.time}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#F7F5F2]/14 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedRequest)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-semibold tracking-[0.08em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#1E436E] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C48F5A]" aria-hidden="true" />
                    Confirm on WhatsApp
                  </a>
                  <a
                    href={CHROMEPET_SALON.phoneHref}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-semibold tracking-[0.08em] uppercase border border-[#F7F5F2]/25 text-[#F7F5F2] hover:border-[#C48F5A] hover:text-[#C48F5A] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    Call Desk
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="py-3.5 px-5 text-xs font-medium tracking-[0.08em] uppercase text-[#F7F5F2]/70 hover:text-[#F7F5F2] transition-colors cursor-pointer"
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-3 gap-2 pb-6 mb-6 border-b border-[#F7F5F2]/14">
                  {[
                    { num: 1 as const, title: 'Category & Service' },
                    { num: 2 as const, title: 'Date & Time' },
                    { num: 3 as const, title: 'Your Details' },
                  ].map((item) => {
                    const active = step === item.num;
                    const completed = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => {
                          setErrorMessage(null);
                          setStep(item.num);
                        }}
                        className={`p-3 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#163254] border-[#C48F5A] text-[#F7F5F2]'
                            : completed
                            ? 'bg-[#24160F] border-[#C48F5A]/40 text-[#F7F5F2]/90'
                            : 'bg-transparent border-[#F7F5F2]/12 text-[#F7F5F2]/55 hover:text-[#F7F5F2]'
                        }`}
                      >
                        <span className="block text-[11px] text-[#C48F5A] tabular-nums">
                          Step 0{item.num}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold truncate">
                          {item.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-2.5 p-4 bg-[#24160F] border border-[#C48F5A]/60 text-sm text-[#F7F5F2]"
                  >
                    <AlertCircle className="w-4 h-4 text-[#C48F5A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.1em] text-[#C48F5A] font-medium mb-2.5">
                          Select Category
                        </label>
                        <div className="grid grid-cols-3 gap-2.5">
                          {(['Women', 'Men', 'Bridal'] as const).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setGuestType(type)}
                              className={`py-3.5 px-3 text-xs font-semibold uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                                guestType === type
                                  ? 'bg-[#24160F] border-[#C48F5A] text-[#F7F5F2]'
                                  : 'border-[#F7F5F2]/18 text-[#F7F5F2]/70 hover:border-[#C48F5A]/50'
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-service"
                          className="block text-xs uppercase tracking-[0.1em] text-[#C48F5A] font-medium mb-2.5"
                        >
                          Selected Service *
                        </label>
                        <select
                          id="booking-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full px-3.5 py-3.5 text-sm bg-[#0E1E33] border border-[#F7F5F2]/20 text-[#F7F5F2] focus:outline-none focus:border-[#C48F5A]"
                        >
                          {ALL_BOOKABLE_SERVICES.map((item) => (
                            <option key={item} value={item} className="bg-[#0A0A0C]">
                              {item}
                            </option>
                          ))}
                          <option value="Full Consultation & Custom Package" className="bg-[#0A0A0C]">
                            Full Consultation &amp; Custom Package
                          </option>
                        </select>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/40 hover:bg-[#1E436E] transition-colors cursor-pointer"
                        >
                          Continue to Date &amp; Time
                          <ArrowRight className="w-4 h-4 text-[#C48F5A]" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-xs uppercase tracking-[0.1em] text-[#C48F5A] font-medium mb-2.5"
                        >
                          Preferred Date *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          min={getTodayIso()}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-3.5 py-3.5 text-sm bg-[#0E1E33] border border-[#F7F5F2]/20 text-[#F7F5F2] focus:outline-none focus:border-[#C48F5A] tabular-nums"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-[0.1em] text-[#C48F5A] font-medium mb-2.5">
                          Preferred Time Slot (7:00 AM – 10:00 PM)
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                          {CHROMEPET_SALON.timeSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTime(slot)}
                              className={`py-2.5 px-2 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                                time === slot
                                  ? 'bg-[#24160F] border-[#C48F5A] text-[#F7F5F2]'
                                  : 'border-[#F7F5F2]/15 text-[#F7F5F2]/70 hover:border-[#C48F5A]/50'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-[#F7F5F2]/75 hover:text-[#F7F5F2] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!date || date < getTodayIso()) {
                              setErrorMessage('Please select today or a future date.');
                              return;
                            }
                            setErrorMessage(null);
                            setStep(3);
                          }}
                          className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/40 hover:bg-[#1E436E] transition-colors cursor-pointer"
                        >
                          Continue to Details
                          <ArrowRight className="w-4 h-4 text-[#C48F5A]" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-5">
                      <div className="p-3.5 bg-[#0E1E33] border border-[#F7F5F2]/12 text-xs text-[#F7F5F2]/80 flex flex-wrap items-center justify-between gap-2">
                        <span>
                          <strong className="text-[#C48F5A]">{guestType}:</strong> {service}
                        </span>
                        <span className="tabular-nums text-[#C48F5A]">
                          {date} · {time}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="booking-name"
                            className="block text-xs uppercase tracking-[0.1em] text-[#C48F5A] font-medium mb-2"
                          >
                            Name *
                          </label>
                          <input
                            id="booking-name"
                            type="text"
                            required
                            maxLength={80}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            className="w-full px-3.5 py-3 text-sm bg-[#0E1E33] border border-[#F7F5F2]/20 text-[#F7F5F2] placeholder:text-[#F7F5F2]/40 focus:outline-none focus:border-[#C48F5A]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="block text-xs uppercase tracking-[0.1em] text-[#C48F5A] font-medium mb-2"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            required
                            maxLength={20}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full px-3.5 py-3 text-sm bg-[#0E1E33] border border-[#F7F5F2]/20 text-[#F7F5F2] placeholder:text-[#F7F5F2]/40 focus:outline-none focus:border-[#C48F5A] tabular-nums"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-notes"
                          className="block text-xs uppercase tracking-[0.1em] text-[#C48F5A] font-medium mb-2"
                        >
                          Additional Requirements
                        </label>
                        <textarea
                          id="booking-notes"
                          rows={2}
                          maxLength={400}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Hair length, occasion timing, or consultation notes..."
                          className="w-full px-3.5 py-3 text-sm bg-[#0E1E33] border border-[#F7F5F2]/20 text-[#F7F5F2] placeholder:text-[#F7F5F2]/40 focus:outline-none focus:border-[#C48F5A] resize-y"
                        />
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium uppercase tracking-[0.08em] text-[#F7F5F2]/75 hover:text-[#F7F5F2] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          Back
                        </button>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <button
                            type="submit"
                            className="py-3.5 px-6 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#1E436E] transition-colors cursor-pointer"
                          >
                            Prepare Booking Request
                          </button>
                          <a
                            href={buildWhatsAppUrl(null)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-semibold tracking-[0.08em] uppercase bg-[#24160F] border border-[#C48F5A]/45 text-[#F7F5F2] hover:bg-[#C48F5A] hover:text-[#0A0A0C] transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            WhatsApp Booking
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
