import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, type ServiceDivision } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookClick: () => void;
  onSelectDivisionJump: (division: ServiceDivision) => void;
}

export function Hero({ onBookClick, onSelectDivisionJump }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="top" className="relative bg-[#0A0A0C] text-[#F7F5F2]">
      {/* Full-width Naturals-style Hero Banner Carousel */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] w-full overflow-hidden flex items-end lg:items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
          >
            <ResilientImage
              src={slide.image}
              alt={slide.imageAlt}
              className="w-full h-full object-cover object-center"
              containerClassName="w-full h-full"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/92 via-[#0E1E33]/68 to-[#0A0A0C]/25"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/85 via-transparent to-[#0A0A0C]/35"
              aria-hidden="true"
            />
          </div>
        ))}

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C48F5A] font-semibold mb-4">
              {currentSlide.kicker}
            </p>

            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.02] tracking-[-0.015em] text-[#F7F5F2] font-normal">
              {currentSlide.headline}{' '}
              <span className="italic text-[#C48F5A] block sm:inline">
                {currentSlide.highlight}
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-[1.7] text-[#F7F5F2]/85 max-w-[50ch]">
              {currentSlide.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/50 hover:bg-[#1E436E] hover:border-[#C48F5A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 text-[#C48F5A]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onSelectDivisionJump(currentSlide.targetDivision || 'women')
                }
                className="inline-flex items-center justify-center px-6 py-4 text-xs font-semibold tracking-[0.1em] uppercase bg-[#24160F]/85 text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#C48F5A] hover:text-[#0A0A0C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-10 bg-[#C48F5A]'
                      : 'w-4 bg-[#F7F5F2]/35 hover:bg-[#F7F5F2]/65'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous hero slide"
                className="w-10 h-10 inline-flex items-center justify-center bg-[#0A0A0C]/70 border border-[#F7F5F2]/25 text-[#F7F5F2] hover:border-[#C48F5A] hover:text-[#C48F5A] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next hero slide"
                className="w-10 h-10 inline-flex items-center justify-center bg-[#0A0A0C]/70 border border-[#F7F5F2]/25 text-[#F7F5F2] hover:border-[#C48F5A] hover:text-[#C48F5A] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Division Jump Strip (Naturals-style Men / Women / Bridal dock) */}
      <div className="bg-[#0E1E33] border-y border-[#C48F5A]/30">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#F7F5F2]/14">
          {(
            [
              {
                division: 'women' as const,
                kicker: '01 · For Her',
                title: 'Services for Women',
                sub: 'Haircuts, Colour, Smoothing, Facials & Waxing',
              },
              {
                division: 'men' as const,
                kicker: '02 · For Him',
                title: 'Services for Men',
                sub: 'Haircuts, Fades, Beard Sculpting, Scalp & Skincare',
              },
              {
                division: 'bridal' as const,
                kicker: '03 · Celebrations',
                title: 'Bridal & Special Occasions',
                sub: 'Bridal Makeup, Draping, Pre-Wedding & Grooming',
              },
            ] as const
          ).map((item) => (
            <button
              key={item.division}
              type="button"
              onClick={() => onSelectDivisionJump(item.division)}
              className="group py-5 px-4 sm:px-7 text-left flex items-center justify-between gap-4 hover:bg-[#24160F] transition-colors cursor-pointer"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#C48F5A] font-semibold">
                  {item.kicker}
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl text-[#F7F5F2] group-hover:text-[#C48F5A] transition-colors">
                  {item.title}
                </p>
                <p className="text-xs text-[#F7F5F2]/70 mt-0.5">{item.sub}</p>
              </div>
              <ArrowRight
                className="w-4 h-4 text-[#C48F5A] transition-transform group-hover:translate-x-1 shrink-0"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
