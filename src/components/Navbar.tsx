import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { InbblLogo } from './InbblLogo';

interface NavbarProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > Math.max(280, window.innerHeight * 0.78));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePrivacyClick = (e: React.MouseEvent) => {
    setMobileOpen(false);
    if (onOpenPrivacy) {
      e.preventDefault();
      onOpenPrivacy();
    }
  };

  const handleTermsClick = (e: React.MouseEvent) => {
    setMobileOpen(false);
    if (onOpenTerms) {
      e.preventDefault();
      onOpenTerms();
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-stone-100'
          : 'bg-[#CDBBFF] border-b border-transparent'
      }`}
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 h-[68px] sm:h-[84px] flex items-center justify-between gap-4">
        
        {/* Left: Tightly Cropped Inbble Logo + Display Wordmark directly on hero bg */}
        <a href="#" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <InbblLogo
            variant="mark"
            size="sm"
            className="w-6 h-8 sm:w-8 sm:h-11 group-hover:scale-105 transition-transform"
          />
          <span className="font-display text-[22px] sm:text-[30px] font-bold tracking-tight text-inbbl-ink leading-none">
            Inbble
          </span>
        </a>

        {/* Center: Actual Section-Wise Rounded Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center gap-1 lg:gap-1.5 rounded-full px-3 lg:px-4 py-2 transition-all ${
            scrolled
              ? 'bg-white border border-stone-200/80 shadow-sm'
              : 'bg-white/90 backdrop-blur-md shadow-sm'
          }`}
        >
          <a href="#about" className="px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light/70 rounded-full transition whitespace-nowrap">
            About
          </a>
          <a href="#features" className="px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light/70 rounded-full transition whitespace-nowrap">
            Features
          </a>
          <a href="#why-dolphin" className="px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light/70 rounded-full transition whitespace-nowrap">
            Why Dolphin
          </a>
          <a href="#get-app" className="px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light/70 rounded-full transition whitespace-nowrap">
            Get App
          </a>
          <a 
            href="#privacy" 
            onClick={handlePrivacyClick}
            className="px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light/70 rounded-full transition whitespace-nowrap cursor-pointer"
          >
            Privacy
          </a>
        </nav>

        {/* Right: Mobile Hamburger Pill Only (Language button removed) */}
        <div className="flex items-center md:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-inbbl-ink transition cursor-pointer ${
              scrolled
                ? 'bg-white border border-stone-200/80 shadow-sm'
                : 'bg-white/90 hover:bg-white shadow-sm'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Navigation Drawer (Actual Section Links) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200/60 bg-white/95 backdrop-blur-md px-5 py-4 space-y-1.5 shadow-lg">
          <a href="#about" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light rounded-xl transition">
            About
          </a>
          <a href="#features" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light rounded-xl transition">
            Features
          </a>
          <a href="#why-dolphin" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light rounded-xl transition">
            Why Dolphin
          </a>
          <a href="#get-app" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light rounded-xl transition">
            Get App
          </a>
          <a href="#privacy" onClick={handlePrivacyClick} className="block px-4 py-2.5 text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light rounded-xl transition">
            Privacy Policy
          </a>
          <a href="#terms" onClick={handleTermsClick} className="block px-4 py-2.5 text-sm font-semibold text-inbbl-ink hover:bg-inbbl-light rounded-xl transition">
            Terms of Service
          </a>
        </div>
      )}
    </header>
  );
};
