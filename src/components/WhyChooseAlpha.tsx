import { CHROMEPET_SALON, WHY_CHOOSE_HIGHLIGHTS } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

export function WhyChooseAlpha() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F7F5F2] text-[#0A0A0C] border-b border-[#0A0A0C]/12">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#7C4D30] font-semibold mb-3">
                About Us &amp; Why Choose Alpha
              </p>
              <h2 className="font-serif text-[clamp(2.15rem,3.8vw,3.4rem)] leading-[1.08] text-[#0A0A0C] font-normal">
                Chromepet’s Trusted Studio for{' '}
                <span className="italic text-[#163254]">Men &amp; Women</span>
              </h2>
              <p className="mt-5 text-base sm:text-[17px] leading-[1.75] text-[#4A443F] max-w-[56ch]">
                Situated at 70 Nemilichery High Road in Bharathipuram,{' '}
                <strong className="font-medium text-[#0A0A0C]">{CHROMEPET_SALON.brandName}</strong>{' '}
                (listed locally as <em>{CHROMEPET_SALON.listedName}</em>) brings thoughtful hair design,
                clinical skin rituals, spa comfort, and wedding artistry together under one accessible roof.
              </p>
            </div>

            {/* Verified Business Metrics Row */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-5 py-6 border-y border-[#0A0A0C]/15">
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#163254] tabular-nums">
                  {CHROMEPET_SALON.rating} / 5
                </p>
                <p className="mt-1 text-xs text-[#4A443F]">Justdial &amp; Magicpin Score</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#7C4D30] tabular-nums">
                  {CHROMEPET_SALON.justdialRatingsCount}
                </p>
                <p className="mt-1 text-xs text-[#4A443F]">Justdial Verified Ratings</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-3xl sm:text-4xl text-[#0A0A0C] tabular-nums">
                  7 AM – 10 PM
                </p>
                <p className="mt-1 text-xs text-[#4A443F]">Open All 7 Days</p>
              </div>
            </div>

            {/* Balanced Why Choose List */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_HIGHLIGHTS.map((item) => (
                <div key={item.number} className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7C4D30] tabular-nums">
                    {item.number}. {item.title}
                  </p>
                  <p className="text-sm text-[#4A443F] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex-1 min-h-[360px] overflow-hidden bg-[#0E1E33] border border-[#0A0A0C]/12">
              <ResilientImage
                src="/src/assets/images/salon_signature_interior_1798389967261.jpg"
                alt="Reception lounge and curated haircare apothecary wall at Alpha Unisex Beauty Salon"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full min-h-[360px]"
              />
            </div>

            <div className="bg-[#24160F] text-[#F7F5F2] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#C48F5A] font-medium">
                  Verified Studio Standard
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl">
                  Consultation-first grooming with transparent upfront pricing.
                </p>
              </div>
              <span className="text-xs text-[#F7F5F2]/75 whitespace-nowrap">
                {CHROMEPET_SALON.accessibilityNote}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
