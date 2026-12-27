import { ArrowRight, ExternalLink } from 'lucide-react';
import { CHROMEPET_SALON, type ServiceDivision } from '../data/salonData';

interface FinalCtaFooterProps {
  onBookClick: () => void;
  onSelectDivision: (division: ServiceDivision) => void;
}

export function FinalCtaFooter({ onBookClick, onSelectDivision }: FinalCtaFooterProps) {
  return (
    <>
      <section className="py-20 lg:py-24 bg-[#24160F] text-[#F7F5F2]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs tracking-[0.18em] uppercase text-[#C48F5A] font-medium mb-4">
            Alpha Unisex Beauty Salon · Chromepet
          </p>
          <h2 className="font-serif text-[clamp(2.3rem,4.5vw,4rem)] leading-[1.06] text-[#F7F5F2] font-normal">
            Your next <span className="italic text-[#C48F5A]">signature look</span> starts here.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#F7F5F2]/80 max-w-xl mx-auto leading-relaxed">
            Open daily 7:00 AM – 10:00 PM at 70, Nemilichery High Road, Bharathipuram, Chromepet.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#1E436E] transition-colors cursor-pointer"
            >
              Book Your Appointment
              <ArrowRight className="w-4 h-4 text-[#C48F5A]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Multi-Column Naturals-Inspired Footer */}
      <footer className="bg-[#0A0A0C] text-[#F7F5F2]/75 py-16 text-xs border-t border-[#C48F5A]/25">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F7F5F2]/12">
            {/* Col 1: Logo & Short Description */}
            <div className="lg:col-span-4 space-y-4">
              <p className="font-serif text-3xl text-[#F7F5F2]">
                Alpha <span className="italic text-[#C48F5A]">Salon</span>
              </p>
              <p className="leading-relaxed text-[#F7F5F2]/68 max-w-xs">
                {CHROMEPET_SALON.brandName} (listed locally as {CHROMEPET_SALON.listedName}) offers
                precision hair styling, skincare facials, rejuvenating spa care, and bridal services in
                Chromepet, Chennai.
              </p>
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/40 hover:bg-[#1E436E] transition-colors cursor-pointer"
              >
                Book Appointment
              </button>
            </div>

            {/* Col 2: Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <p className="uppercase tracking-[0.12em] text-[#C48F5A] font-semibold">Navigation</p>
              <ul className="space-y-2">
                <li>
                  <a href="#top" className="hover:text-[#C48F5A]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#C48F5A]">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#bridal" className="hover:text-[#C48F5A]">
                    Bridal Studio
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#C48F5A]">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#C48F5A]">
                    Customer Reviews
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#C48F5A]">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Women Services */}
            <div className="lg:col-span-2 space-y-3">
              <p className="uppercase tracking-[0.12em] text-[#C48F5A] font-semibold">
                Women Services
              </p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('women')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Haircuts &amp; Styling
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('women')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Hair Colour &amp; Highlights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('women')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Straightening &amp; Spa
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('women')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Facials, Skincare &amp; Waxing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('bridal')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Bridal &amp; Draping
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Men Services */}
            <div className="lg:col-span-2 space-y-3">
              <p className="uppercase tracking-[0.12em] text-[#C48F5A] font-semibold">
                Men Services
              </p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('men')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Haircuts &amp; Fades
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('men')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Beard Grooming &amp; Shave
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('men')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Hair Colour &amp; Scalp Spa
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('men')}
                    className="hover:text-[#C48F5A] text-left cursor-pointer"
                  >
                    Men&apos;s Skincare &amp; De-Tan
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 5: Contact, Address, Hours, Maps & Social */}
            <div className="lg:col-span-2 space-y-3">
              <p className="uppercase tracking-[0.12em] text-[#C48F5A] font-semibold">
                Visit &amp; Contact
              </p>
              <p className="text-[#F7F5F2] leading-relaxed">{CHROMEPET_SALON.address}</p>
              <p className="tabular-nums">{CHROMEPET_SALON.hoursDisplay}</p>
              <a
                href={CHROMEPET_SALON.phoneHref}
                className="block text-[#C48F5A] font-semibold hover:text-[#F7F5F2] tabular-nums"
              >
                {CHROMEPET_SALON.phoneDisplay}
              </a>
              <div className="pt-1 space-y-1.5">
                <a
                  href={CHROMEPET_SALON.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C48F5A]"
                >
                  Google Maps Directions
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <br />
                <a
                  href={CHROMEPET_SALON.instagramSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C48F5A]"
                >
                  {CHROMEPET_SALON.instagramLabel}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[#F7F5F2]/55">
            <p>
              © {new Date().getFullYear()} Alpha Unisex Beauty Salon · 70, Nemilichery High Road,
              Chromepet, Chennai.
            </p>
            <p>Consultation pricing &amp; social links confirmed by salon management.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
