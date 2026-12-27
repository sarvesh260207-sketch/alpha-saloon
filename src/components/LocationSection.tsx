import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CHROMEPET_SALON } from '../data/salonData';

interface LocationSectionProps {
  onBookClick: () => void;
}

export function LocationSection({ onBookClick }: LocationSectionProps) {
  const whatsappQuickUrl = `https://wa.me/${CHROMEPET_SALON.whatsappNumber}?text=${encodeURIComponent(
    'Hello Alpha Unisex Beauty Salon (Chromepet), I would like to enquire about an appointment.'
  )}`;

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#F7F5F2] text-[#0A0A0C] border-b border-[#0A0A0C]/12"
    >
      <div id="location" className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0A0A0C]/12">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#7C4D30] font-semibold mb-3">
              Contact &amp; Salon Locator · Chromepet
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0A0A0C] font-normal">
              Visit Us in <span className="italic text-[#163254]">Bharathipuram</span>
            </h2>
          </div>

          <a
            href={CHROMEPET_SALON.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.08em] uppercase border border-[#0A0A0C] text-[#0A0A0C] hover:bg-[#163254] hover:text-[#F7F5F2] hover:border-[#163254] transition-colors whitespace-nowrap self-start md:self-auto"
          >
            Open Google Maps Directions
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 bg-[#0E1E33] text-[#F7F5F2] border border-[#C48F5A]/25 p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#C48F5A] font-medium">
                  {CHROMEPET_SALON.neighbourhood}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#F7F5F2] font-normal">
                  {CHROMEPET_SALON.brandName}
                </h3>
                <p className="mt-1 text-xs text-[#F7F5F2]/65">
                  Listed locally as {CHROMEPET_SALON.listedName}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-[#F7F5F2]/15 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C48F5A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-[#F7F5F2] font-medium leading-relaxed">
                      {CHROMEPET_SALON.address}
                    </p>
                    <p className="text-xs text-[#F7F5F2]/65 mt-1">{CHROMEPET_SALON.landmark}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C48F5A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-[#F7F5F2] font-medium tabular-nums">
                      {CHROMEPET_SALON.hoursDisplay}
                    </p>
                    <p className="text-xs text-[#F7F5F2]/65 mt-1">
                      {CHROMEPET_SALON.accessibilityNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C48F5A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <a
                      href={CHROMEPET_SALON.phoneHref}
                      className="text-[#C48F5A] font-medium hover:text-[#F7F5F2] transition-colors tabular-nums"
                    >
                      {CHROMEPET_SALON.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#F7F5F2]/65 mt-0.5">
                      Tap to call Chromepet reception directly
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F7F5F2]/15 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                <a
                  href={CHROMEPET_SALON.mapsPhotosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C48F5A] hover:text-[#F7F5F2]"
                >
                  Google Photos
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={CHROMEPET_SALON.instagramSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F7F5F2]/75 hover:text-[#C48F5A]"
                >
                  {CHROMEPET_SALON.instagramLabel}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F7F5F2]/15 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookClick}
                className="flex-1 min-w-[160px] py-3.5 px-5 text-xs font-semibold tracking-[0.1em] uppercase bg-[#24160F] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#C48F5A] hover:text-[#0A0A0C] transition-colors cursor-pointer"
              >
                Book Appointment
              </button>
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-semibold tracking-[0.08em] uppercase border border-[#F7F5F2]/30 text-[#F7F5F2] hover:border-[#C48F5A] hover:text-[#C48F5A] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C48F5A]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 min-h-[380px] lg:min-h-[480px] border border-[#0A0A0C]/15 bg-[#EDE8E1] overflow-hidden">
              <iframe
                title="Google Maps location for Alpha Hair & Beauty Salon Chromepet"
                src={`https://maps.google.com/maps?q=${CHROMEPET_SALON.mapsEmbedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[380px] lg:min-h-[480px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
