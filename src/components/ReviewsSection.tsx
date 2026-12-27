import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { CHROMEPET_SALON, VERIFIED_REVIEW_CAROUSEL } from '../data/salonData';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = VERIFIED_REVIEW_CAROUSEL[activeIndex];

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#0E1E33] text-[#F7F5F2]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#F7F5F2]/15">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#C48F5A] font-medium mb-3">
              Verified Client Reviews · Chromepet
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] leading-[1.08] text-[#F7F5F2] font-normal">
              Rated <span className="italic text-[#C48F5A]">4.9 / 5</span> Across Local Directories
            </h2>
          </div>

          <a
            href={CHROMEPET_SALON.mapsReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.08em] uppercase bg-[#0A0A0C] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#24160F] transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            View All Google Reviews
            <ExternalLink className="w-3.5 h-3.5 text-[#C48F5A]" aria-hidden="true" />
          </a>
        </div>

        {/* Naturals-style Interactive Review Carousel */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 bg-[#0A0A0C] border border-[#C48F5A]/30 p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#C48F5A] font-medium">
                Chromepet Aggregate Rating
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-6xl text-[#F7F5F2] tabular-nums">
                  {CHROMEPET_SALON.rating}
                </span>
                <span className="text-sm text-[#F7F5F2]/65 tabular-nums">/ 5.0</span>
              </div>
              <div className="mt-3 flex items-center gap-1 text-[#C48F5A]" aria-hidden="true">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="mt-4 text-sm text-[#F7F5F2]/80 leading-relaxed tabular-nums">
                Backed by {CHROMEPET_SALON.justdialRatingsCount} ratings on Justdial and{' '}
                {CHROMEPET_SALON.magicpinRatingsCount} ratings on Magicpin.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#F7F5F2]/14 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {VERIFIED_REVIEW_CAROUSEL.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View review highlight ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 transition-all cursor-pointer ${
                      idx === activeIndex ? 'w-8 bg-[#C48F5A]' : 'w-3 bg-[#F7F5F2]/30'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + VERIFIED_REVIEW_CAROUSEL.length) %
                        VERIFIED_REVIEW_CAROUSEL.length
                    )
                  }
                  aria-label="Previous review highlight"
                  className="w-9 h-9 inline-flex items-center justify-center border border-[#F7F5F2]/25 text-[#F7F5F2] hover:border-[#C48F5A] hover:text-[#C48F5A] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % VERIFIED_REVIEW_CAROUSEL.length)
                  }
                  aria-label="Next review highlight"
                  className="w-9 h-9 inline-flex items-center justify-center border border-[#F7F5F2]/25 text-[#F7F5F2] hover:border-[#C48F5A] hover:text-[#C48F5A] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-[#24160F] border border-[#C48F5A]/25 p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.12em] text-[#C48F5A]">
                <span>{current.platform}</span>
                <span className="tabular-nums">
                  {current.rating} · {current.reviewVolume}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-3xl sm:text-4xl text-[#F7F5F2] leading-[1.15]">
                {current.title}
              </h3>

              <p className="mt-5 text-base sm:text-lg leading-[1.75] text-[#F7F5F2]/85 max-w-[60ch]">
                {current.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F7F5F2]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <span className="text-[#F7F5F2]/65">{current.attributionNote}</span>
              <a
                href={current.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C48F5A] hover:text-[#F7F5F2] font-semibold whitespace-nowrap"
              >
                Open Live Reviews
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
