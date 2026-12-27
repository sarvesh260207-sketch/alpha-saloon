import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_SHOWCASE_BLOCKS,
  type ServiceDivision,
} from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface ServicesShowcaseProps {
  activeDivision: ServiceDivision;
  onDivisionChange: (division: ServiceDivision) => void;
  onBookService: (serviceTitle: string, division: ServiceDivision) => void;
}

const DIVISION_TABS: { id: ServiceDivision; label: string; subtitle: string }[] = [
  { id: 'women', label: 'Services for Women', subtitle: 'Hair, Colour, Smoothing & Skincare' },
  { id: 'men', label: 'Services for Men', subtitle: 'Cuts, Beard, Scalp & Grooming' },
  { id: 'bridal', label: 'Bridal & Occasions', subtitle: 'Makeup, Hair, Draping & Pre-Wedding' },
];

export function ServicesShowcase({
  activeDivision,
  onDivisionChange,
  onBookService,
}: ServicesShowcaseProps) {
  const blocks = SERVICE_SHOWCASE_BLOCKS.filter(
    (block) => block.division === activeDivision
  );

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#0A0A0C] text-[#F7F5F2]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#F7F5F2]/15">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#C48F5A] font-semibold mb-3">
              Our Services · Naturals-Style Directory
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.9vw,3.6rem)] leading-[1.06] text-[#F7F5F2] font-normal">
              Curated Experiences for{' '}
              <span className="italic text-[#C48F5A]">Her, Him &amp; Bridal</span>
            </h2>
          </div>

          <p className="text-sm text-[#F7F5F2]/75 max-w-md leading-relaxed">
            Browse dedicated grooming and beauty verticals below. Exact pricing is confirmed upon
            consultation based on hair length and skin needs.
          </p>
        </div>

        {/* Dedicated MEN / WOMEN / BRIDAL Flagship Tabs */}
        <div
          role="tablist"
          aria-label="Browse services by guest category"
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-8 border-b border-[#F7F5F2]/12"
        >
          {DIVISION_TABS.map((tab) => {
            const isActive = activeDivision === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onDivisionChange(tab.id)}
                className={`p-5 text-left border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0E1E33] border-[#C48F5A] text-[#F7F5F2]'
                    : 'bg-[#121012] border-[#F7F5F2]/14 text-[#F7F5F2]/72 hover:border-[#C48F5A]/50 hover:text-[#F7F5F2]'
                }`}
              >
                <p className="font-serif text-2xl text-[#F7F5F2]">{tab.label}</p>
                <p
                  className={`mt-1 text-xs ${
                    isActive ? 'text-[#C48F5A]' : 'text-[#F7F5F2]/55'
                  }`}
                >
                  {tab.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Large Image-Led Service Showcase Rows (Not 3-column generic cards) */}
        <div className="divide-y divide-[#F7F5F2]/12">
          {blocks.map((block, idx) => {
            const reverseOrder = idx % 2 === 1;
            return (
              <article
                key={block.id}
                className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-6 ${reverseOrder ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div
                    className={`${block.aspectClass} w-full overflow-hidden bg-[#0E1E33] border border-[#C48F5A]/20`}
                  >
                    <ResilientImage
                      src={block.image}
                      alt={block.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      containerClassName="w-full h-full min-h-[260px]"
                      fallbackLabel={block.title}
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    reverseOrder ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-[#C48F5A] font-semibold">
                    <span className="tabular-nums">{block.index}.</span>
                    <span aria-hidden="true">/</span>
                    <span>
                      {block.division === 'women'
                        ? 'Women'
                        : block.division === 'men'
                        ? 'Men'
                        : 'Bridal & Occasions'}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.1] text-[#F7F5F2] font-normal">
                    {block.title}
                  </h3>

                  <p className="mt-4 text-base leading-[1.72] text-[#F7F5F2]/78 max-w-[54ch]">
                    {block.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#F7F5F2]/88">
                    {block.includedServices.map((srv, srvIdx) => (
                      <span key={srv} className="inline-flex items-center gap-3">
                        <span>{srv}</span>
                        {srvIdx < block.includedServices.length - 1 && (
                          <span aria-hidden="true" className="text-[#C48F5A]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#F7F5F2]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#F7F5F2]/60">{block.pricingNote}</p>

                    <button
                      type="button"
                      onClick={() => onBookService(block.title, block.division)}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#24160F] hover:border-[#C48F5A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Now
                      <ArrowUpRight className="w-4 h-4 text-[#C48F5A]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
