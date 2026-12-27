import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRIDAL_STAGES } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface BridalStudioProps {
  onBookBridal: () => void;
}

export function BridalStudio({ onBookBridal }: BridalStudioProps) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const currentStage = BRIDAL_STAGES[activeStageIndex];

  return (
    <section id="bridal" className="py-20 lg:py-28 bg-[#24160F] text-[#F7F5F2]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#0A0A0C] border border-[#C48F5A]/30">
              <ResilientImage
                src="/src/assets/images/service_bridal_glamour_1798389966583.jpg"
                alt="South Asian bride receiving luminous makeup and jasmine floral hair finishing"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full min-h-[380px]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#C48F5A] font-medium mb-4">
                Bridal &amp; Special Occasions
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,3.9vw,3.6rem)] leading-[1.06] text-[#F7F5F2] font-normal">
                Your Special Day Deserves{' '}
                <span className="italic text-[#C48F5A]">Something Extraordinary.</span>
              </h2>
              <p className="mt-4 text-base text-[#F7F5F2]/80 leading-[1.7] max-w-[56ch]">
                Tailored bridal and occasion styling in Chromepet—combining luminous skin prep,
                floral hair artistry, saree draping, and pre-wedding grooming packages.
              </p>

              {/* Naturals-inspired 5-Stage Bridal Journey */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-2">
                {BRIDAL_STAGES.map((stage, idx) => {
                  const active = idx === activeStageIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveStageIndex(idx)}
                      className={`p-3.5 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0E1E33] border-[#C48F5A] text-[#F7F5F2]'
                          : 'bg-[#0A0A0C]/45 border-[#F7F5F2]/15 text-[#F7F5F2]/70 hover:border-[#C48F5A]/50 hover:text-[#F7F5F2]'
                      }`}
                    >
                      <span className="block text-[11px] text-[#C48F5A] tabular-nums font-semibold">
                        Stage {stage.step}
                      </span>
                      <span className="mt-1 block text-xs font-semibold leading-snug">
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 p-6 sm:p-8 bg-[#0A0A0C] border border-[#C48F5A]/25">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C48F5A] uppercase tracking-[0.12em]">
                  <span>
                    Stage {currentStage.step} · {currentStage.title}
                  </span>
                  <span>{currentStage.focus}</span>
                </div>
                <p className="mt-3 font-serif text-2xl sm:text-3xl text-[#F7F5F2] leading-[1.28]">
                  {currentStage.description}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F7F5F2]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#F7F5F2]/75">
                Early <strong className="text-[#C48F5A]">7:00 AM</strong> studio access daily for morning ceremonies.
              </div>
              <button
                type="button"
                onClick={onBookBridal}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#1E436E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Bridal Consultation
                <ArrowRight className="w-4 h-4 text-[#C48F5A]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
