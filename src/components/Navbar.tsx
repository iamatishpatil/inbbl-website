import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, Shield, FileText } from 'lucide-react';
import { InbblLogo } from './InbblLogo';

interface NavbarProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('about');
  const navRef = useRef<HTMLElement | null>(null);
  const lastScrollYRef = useRef<number>(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const heroCutoff = window.innerWidth < 1024 ? 320 : Math.max(360, window.innerHeight * 0.78);
      setScrolled(currentY > heroCutoff);

      // Hide navbar on scroll down, immediately reveal on scroll up or near top
      if (currentY <= 60) {
        setNavVisible(true);
      } else if (currentY < lastScrollYRef.current - 2) {
        setNavVisible(true);
      } else if (currentY > lastScrollYRef.current + 4) {
        setNavVisible(false);
        setLegalOpen(false);
        setMobileOpen(false);
      }

      lastScrollYRef.current = currentY;

      const sections = ['about', 'features', 'why-dolphin', 'get-app'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setLegalOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setLegalOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handlePrivacyClick = (e: React.MouseEvent) => {
    setMobileOpen(false);
    setLegalOpen(false);
    if (onOpenPrivacy) {
      e.preventDefault();
      onOpenPrivacy();
    }
  };

  const handleTermsClick = (e: React.MouseEvent) => {
    setMobileOpen(false);
    setLegalOpen(false);
    if (onOpenTerms) {
      e.preventDefault();
      onOpenTerms();
    }
  };

  const navLinks = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'features', label: 'Features', href: '#features' },
    { id: 'why-dolphin', label: 'Why Dolphin', href: '#why-dolphin' },
    { id: 'get-app', label: 'Get App', href: '#get-app' },
  ];

  const isShown = navVisible || mobileOpen || legalOpen;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-200 ease-out ${
        isShown
          ? 'translate-y-0 opacity-100'
          : '-translate-y-full opacity-0 pointer-events-none'
      } ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-stone-100'
          : 'bg-[#CDBBFF] border-b border-transparent'
      }`}
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 h-[64px] sm:h-[80px] flex items-center justify-between gap-3">
        
        {/* Left: Brand Logo + Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
        >
          <InbblLogo
            variant="mark"
            size="sm"
            className="w-6 h-8 sm:w-7 sm:h-10 group-hover:scale-105 transition-transform"
          />
          <span className="font-display text-[22px] sm:text-[28px] font-bold tracking-tight text-inbbl-ink leading-none">
            Inbbl
          </span>
        </a>

        {/* Center: Modern Black Rounded Pill Navigation (Desktop & Tablet) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center gap-1 rounded-full bg-black text-white px-2 py-1.5 shadow-[0_10px_30px_rgba(10,10,12,0.18)] ring-1 ring-white/10"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setLegalOpen(false)}
                className={`px-3.5 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-black shadow-sm'
                    : 'text-stone-200 hover:text-white hover:bg-white/15'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Legal Modern Dropdown Trigger inside Black Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLegalOpen((prev) => !prev)}
              aria-expanded={legalOpen}
              className={`px-3.5 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer ${
                legalOpen
                  ? 'bg-white/20 text-white'
                  : 'text-stone-200 hover:text-white hover:bg-white/15'
              }`}
            >
              Safety
            </button>

            {legalOpen && (
              <div className="absolute right-0 mt-3 w-52 bg-black text-white rounded-2xl shadow-2xl border border-white/15 p-2 space-y-1 z-50">
                <a
                  href="#privacy"
                  onClick={handlePrivacyClick}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-stone-200 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-[#CDBBFF]" />
                    Privacy Policy
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
                <a
                  href="#terms"
                  onClick={handleTermsClick}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-stone-200 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-[#CDBBFF]" />
                    Terms of Service
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            )}
          </div>
        </nav>

        {/* Right: Modern Black Mobile Pill Toggle */}
        <div className="flex items-center md:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center gap-2 bg-black hover:bg-stone-900 text-white px-3.5 py-2 rounded-full text-xs font-bold shadow-md transition-transform active:scale-95 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

      </div>

      {/* Modern Floating Dark Mobile Overlay Drawer (Positioned absolutely so it never shifts Hero downward) */}
      <div
        className={`md:hidden absolute left-0 right-0 top-full z-50 px-4 pt-2 transition-all duration-200 ease-out origin-top ${
          mobileOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        <div className="rounded-3xl bg-black/95 text-white backdrop-blur-xl p-4 shadow-2xl border border-white/10 space-y-1.5">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-4 py-3 text-sm font-semibold rounded-2xl transition ${
                  isActive
                    ? 'bg-white text-black'
                    : 'text-stone-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-60" />
              </a>
            );
          })}

          <div className="my-2 border-t border-white/10" />

          <div className="grid grid-cols-2 gap-2">
            <a
              href="#privacy"
              onClick={handlePrivacyClick}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-stone-200 bg-white/10 hover:bg-white/20 rounded-xl transition cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-[#CDBBFF]" />
              <span>Privacy</span>
            </a>
            <a
              href="#terms"
              onClick={handleTermsClick}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-stone-200 bg-white/10 hover:bg-white/20 rounded-xl transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#CDBBFF]" />
              <span>Terms</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
