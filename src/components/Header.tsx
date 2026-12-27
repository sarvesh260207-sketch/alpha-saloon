import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { ServiceDivision } from '../data/salonData';

interface HeaderProps {
  onBookClick: () => void;
  onSelectDivision: (division: ServiceDivision) => void;
}

export function Header({ onBookClick, onSelectDivision }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const scrollToHref = (href: string) => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDivisionLink = (division: ServiceDivision) => {
    setServicesDropdownOpen(false);
    setMobileOpen(false);
    onSelectDivision(division);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0C]/95 backdrop-blur-md border-b border-[#C48F5A]/25">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToHref('#top');
          }}
          className="font-serif text-2xl sm:text-[26px] font-medium tracking-tight text-[#F7F5F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C48F5A]"
        >
          Alpha <span className="italic text-[#C48F5A]">Salon</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.1em] font-medium text-[#F7F5F2]/85"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('#top');
            }}
            className="py-1 hover:text-[#C48F5A] transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('#about');
            }}
            className="py-1 hover:text-[#C48F5A] transition-colors whitespace-nowrap shrink-0"
          >
            About Us
          </a>

          {/* Naturals-style Dropdown for Our Services */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesDropdownOpen}
              onClick={() => setServicesDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 py-2 hover:text-[#C48F5A] transition-colors uppercase tracking-[0.1em] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Our Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesDropdownOpen ? 'rotate-180 text-[#C48F5A]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute left-0 top-full pt-1 w-64">
                <div className="bg-[#0E1E33] border border-[#C48F5A]/30 shadow-xl py-2">
                  <button
                    type="button"
                    onClick={() => handleDivisionLink('women')}
                    className="w-full px-5 py-3 text-left text-xs uppercase tracking-[0.08em] text-[#F7F5F2] hover:bg-[#24160F] hover:text-[#C48F5A] transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>Services for Women</span>
                    <span className="text-[#C48F5A]">→</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDivisionLink('men')}
                    className="w-full px-5 py-3 text-left text-xs uppercase tracking-[0.08em] text-[#F7F5F2] hover:bg-[#24160F] hover:text-[#C48F5A] transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>Services for Men</span>
                    <span className="text-[#C48F5A]">→</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDivisionLink('bridal')}
                    className="w-full px-5 py-3 text-left text-xs uppercase tracking-[0.08em] text-[#F7F5F2] hover:bg-[#24160F] hover:text-[#C48F5A] transition-colors flex items-center justify-between cursor-pointer border-t border-[#F7F5F2]/10"
                  >
                    <span>Bridal &amp; Occasions</span>
                    <span className="text-[#C48F5A]">→</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleDivisionLink('men')}
            className="py-1 hover:text-[#C48F5A] transition-colors uppercase tracking-[0.1em] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Men
          </button>

          <button
            type="button"
            onClick={() => handleDivisionLink('women')}
            className="py-1 hover:text-[#C48F5A] transition-colors uppercase tracking-[0.1em] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Women
          </button>

          <a
            href="#bridal"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('#bridal');
            }}
            className="py-1 hover:text-[#C48F5A] transition-colors whitespace-nowrap shrink-0"
          >
            Bridal
          </a>

          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('#gallery');
            }}
            className="py-1 hover:text-[#C48F5A] transition-colors whitespace-nowrap shrink-0"
          >
            Gallery
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('#contact');
            }}
            className="py-1 hover:text-[#C48F5A] transition-colors whitespace-nowrap shrink-0"
          >
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/45 hover:bg-[#1E436E] hover:border-[#C48F5A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C48F5A]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F7F5F2] hover:bg-[#163254] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0A0C] border-b border-[#C48F5A]/25 px-5 py-5 space-y-3 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToHref('#top');
              }}
              className="text-sm uppercase tracking-[0.1em] font-medium text-[#F7F5F2] py-2.5 border-b border-[#F7F5F2]/10"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToHref('#about');
              }}
              className="text-sm uppercase tracking-[0.1em] font-medium text-[#F7F5F2] py-2.5 border-b border-[#F7F5F2]/10"
            >
              About Us
            </a>

            <div className="border-b border-[#F7F5F2]/10">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-sm uppercase tracking-[0.1em] font-medium text-[#F7F5F2] py-2.5 cursor-pointer"
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C48F5A] transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pb-3 pl-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => handleDivisionLink('women')}
                    className="block w-full text-left text-xs uppercase tracking-[0.08em] text-[#C48F5A] py-1.5 cursor-pointer"
                  >
                    Services for Women →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDivisionLink('men')}
                    className="block w-full text-left text-xs uppercase tracking-[0.08em] text-[#C48F5A] py-1.5 cursor-pointer"
                  >
                    Services for Men →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDivisionLink('bridal')}
                    className="block w-full text-left text-xs uppercase tracking-[0.08em] text-[#C48F5A] py-1.5 cursor-pointer"
                  >
                    Bridal &amp; Occasions →
                  </button>
                </div>
              )}
            </div>

            <a
              href="#bridal"
              onClick={(e) => {
                e.preventDefault();
                scrollToHref('#bridal');
              }}
              className="text-sm uppercase tracking-[0.1em] font-medium text-[#F7F5F2] py-2.5 border-b border-[#F7F5F2]/10"
            >
              Bridal Studio
            </a>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                scrollToHref('#gallery');
              }}
              className="text-sm uppercase tracking-[0.1em] font-medium text-[#F7F5F2] py-2.5 border-b border-[#F7F5F2]/10"
            >
              Gallery
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToHref('#contact');
              }}
              className="text-sm uppercase tracking-[0.1em] font-medium text-[#F7F5F2] py-2.5 border-b border-[#F7F5F2]/10"
            >
              Contact Us
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full py-3.5 px-5 text-xs font-semibold tracking-[0.1em] uppercase bg-[#163254] text-[#F7F5F2] border border-[#C48F5A]/45 cursor-pointer"
          >
            Book Appointment
          </button>
        </div>
      )}
    </header>
  );
}
