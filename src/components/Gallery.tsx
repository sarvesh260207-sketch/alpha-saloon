import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { CHROMEPET_SALON, GALLERY_ITEMS, type GalleryItem } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const amount = Math.round(trackRef.current.clientWidth * 0.72);
    trackRef.current.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const getAspectClass = (ratio: GalleryItem['aspectRatio']) => {
    if (ratio === '16/9') return 'aspect-[16/9]';
    if (ratio === '3/4') return 'aspect-[3/4]';
    return 'aspect-[4/3]';
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F7F5F2] text-[#0A0A0C]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#0A0A0C]/12">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#7C4D30] font-semibold mb-3">
              Gallery · Our Work
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] text-[#0A0A0C] font-normal">
              Inside the Studio &amp; <span className="italic text-[#163254]">Transformations</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Scroll gallery left"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#0A0A0C]/25 text-[#0A0A0C] hover:bg-[#163254] hover:text-[#F7F5F2] hover:border-[#163254] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Scroll gallery right"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#0A0A0C]/25 text-[#0A0A0C] hover:bg-[#163254] hover:text-[#F7F5F2] hover:border-[#163254] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <a
              href={CHROMEPET_SALON.mapsPhotosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.08em] uppercase bg-[#163254] text-[#F7F5F2] hover:bg-[#0A0A0C] transition-colors whitespace-nowrap"
            >
              View Google Photos
              <ExternalLink className="w-3.5 h-3.5 text-[#C48F5A]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Horizontal Editorial Carousel preserving original aspect ratios */}
        <div
          ref={trackRef}
          className="flex gap-6 lg:gap-8 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`snap-start shrink-0 group ${
                item.aspectRatio === '3/4'
                  ? 'w-[280px] sm:w-[320px]'
                  : item.aspectRatio === '16/9'
                  ? 'w-[330px] sm:w-[540px]'
                  : 'w-[310px] sm:w-[440px]'
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`block w-full ${getAspectClass(item.aspectRatio)} overflow-hidden bg-[#EDE8E1] text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163254]`}
                aria-label={`Inspect ${item.title}`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  containerClassName="w-full h-full min-h-[220px]"
                />
              </button>
              <figcaption className="mt-3 border-b border-[#0A0A0C]/12 pb-3">
                <span className="text-xs text-[#7C4D30] uppercase tracking-[0.08em] font-semibold">
                  {item.category}
                </span>
                <p className="font-serif text-2xl text-[#0A0A0C] mt-0.5">{item.title}</p>
                <p className="text-xs text-[#4A443F] mt-1">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0A0A0C]/94 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#F7F5F2] text-[#0A0A0C] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#0A0A0C]/12">
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#7C4D30] font-semibold">
                  {activeItem.category}
                </p>
                <p className="font-serif text-2xl text-[#0A0A0C]">{activeItem.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery preview"
                className="w-10 h-10 inline-flex items-center justify-center text-[#0A0A0C] hover:bg-[#EDE8E1] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 max-h-[68vh] flex items-center justify-center bg-[#0A0A0C] overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-sm text-[#4A443F]">{activeItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#0A0A0C]/25 text-[#0A0A0C] hover:bg-[#EDE8E1] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next image"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#0A0A0C]/25 text-[#0A0A0C] hover:bg-[#EDE8E1] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
