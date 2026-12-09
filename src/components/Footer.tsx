import React, { useState, useRef, useEffect } from 'react';
import { Apple, Play, Sparkles, X } from 'lucide-react';
import { InbblLogo } from './InbblLogo';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const [storeNotice, setStoreNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const APP_STORE_URL = import.meta.env.VITE_APP_STORE_URL || '';
  const PLAY_STORE_URL = import.meta.env.VITE_PLAY_STORE_URL || '';

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showComingSoon = (storeName: string) => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setStoreNotice(`Coming soon! Inbbl for ${storeName} is launching shortly.`);
    timerRef.current = window.setTimeout(() => setStoreNotice(null), 4500);
  };

  const handleStoreClick = (e: React.MouseEvent, storeName: string, url: string) => {
    if (!url) {
      e.preventDefault();
      showComingSoon(storeName);
    }
  };

  return (
    <>
      {/* Bottom Download CTA Section (Matches Hero Brand Palette) */}
      <section id="get-app" className="scroll-mt-20 py-12 sm:py-24 lg:py-28 bg-gradient-to-b from-[#CDBBFF] via-[#C6B1FF] to-[#BFA8FF] text-inbbl-ink">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 text-center space-y-5 sm:space-y-7">
          
          <div className="flex justify-center">
            <InbblLogo
              variant="mark"
              size="md"
              className="w-11 h-14 sm:w-14 sm:h-20 hover:scale-105 transition-transform drop-shadow-[0_14px_28px_rgba(45,20,115,0.2)]"
            />
          </div>

          <div className="space-y-2.5 sm:space-y-3 max-w-2xl mx-auto">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-inbbl-ink/75">
              Play Store & App Store
            </span>
            <h2 className="text-[1.75rem] sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] sm:leading-[1.06] text-inbbl-ink">
              Your people are already out there.
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-inbbl-ink/80 max-w-lg mx-auto leading-relaxed font-medium">
              Connect, make friends, host and join real-world events near you with Inbbl on Google Play and the Apple App Store.
            </p>
          </div>

          {/* Official-Style Google Play & Apple App Store Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2">
            <a
              href={PLAY_STORE_URL || '#get-app'}
              target={PLAY_STORE_URL ? '_blank' : undefined}
              rel={PLAY_STORE_URL ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleStoreClick(e, 'Google Play Store', PLAY_STORE_URL)}
              className="w-full max-w-[260px] sm:max-w-none sm:w-auto sm:min-w-[215px] bg-inbbl-ink hover:bg-black text-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl inline-flex items-center justify-center sm:justify-start gap-3.5 transition shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <Play className="w-6 h-6 fill-white shrink-0" />
              <div className="text-left leading-tight">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-stone-300">
                  Download Now on
                </span>
                <span className="block text-base font-extrabold tracking-tight">
                  Google Play
                </span>
              </div>
            </a>

            <a
              href={APP_STORE_URL || '#get-app'}
              target={APP_STORE_URL ? '_blank' : undefined}
              rel={APP_STORE_URL ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleStoreClick(e, 'Apple App Store', APP_STORE_URL)}
              className="w-full max-w-[260px] sm:max-w-none sm:w-auto sm:min-w-[215px] bg-inbbl-ink hover:bg-black text-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl inline-flex items-center justify-center sm:justify-start gap-3.5 transition shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <Apple className="w-7 h-7 fill-white shrink-0" />
              <div className="text-left leading-tight">
                <span className="block text-[10px] font-semibold tracking-wide text-stone-300">
                  Download Now on
                </span>
                <span className="block text-base font-extrabold tracking-tight">
                  App Store
                </span>
              </div>
            </a>
          </div>

          {/* Coming Soon Notification Pill */}
          {storeNotice && (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2.5 bg-white text-inbbl-ink text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full shadow-lg border border-white/80"
            >
              <Sparkles className="w-4 h-4 text-inbbl-purple shrink-0" />
              <span>{storeNotice}</span>
              <button
                type="button"
                onClick={() => setStoreNotice(null)}
                aria-label="Dismiss message"
                className="ml-1 text-stone-400 hover:text-inbbl-ink transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Clean Responsive Footer */}
      <footer className="py-10 sm:py-12 bg-white text-stone-600 text-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Brand */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 group"
            >
              <InbblLogo variant="mark" size="xs" className="w-5 h-7" />
              <span className="font-display font-bold text-inbbl-ink text-lg">Inbbl</span>
              <span className="text-stone-500 font-medium">- Same world. Closer.</span>
            </a>

            {/* Navigation & Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-semibold text-stone-600">
              <a href="#about" className="hover:text-black transition">About</a>
              <a href="#features" className="hover:text-black transition">Features</a>
              <a href="#why-dolphin" className="hover:text-black transition">Why Dolphin</a>
              <a 
                href="#terms" 
                onClick={(e) => {
                  if (onOpenTerms) {
                    e.preventDefault();
                    onOpenTerms();
                  }
                }} 
                className="hover:text-black transition cursor-pointer"
              >
                Terms of Service
              </a>
              <a 
                href="#privacy" 
                onClick={(e) => {
                  if (onOpenPrivacy) {
                    e.preventDefault();
                    onOpenPrivacy();
                  }
                }} 
                className="hover:text-black transition cursor-pointer"
              >
                Privacy Policy
              </a>
              <a href="mailto:Shrikant@frienduniverse.in" className="hover:text-black transition">Contact</a>
            </div>
          </div>

          {/* Bottom Bar: Store Links & Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 text-stone-500 text-center sm:text-left">
            <div className="flex items-center gap-3 font-semibold text-inbbl-ink/80">
              <a
                href={PLAY_STORE_URL || '#get-app'}
                target={PLAY_STORE_URL ? '_blank' : undefined}
                rel={PLAY_STORE_URL ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!PLAY_STORE_URL) {
                    e.preventDefault();
                    document.getElementById('get-app')?.scrollIntoView({ behavior: 'smooth' });
                    showComingSoon('Google Play Store');
                  }
                }}
                className="inline-flex items-center gap-1.5 hover:text-black transition cursor-pointer"
              >
                <Play className="w-3 h-3 fill-inbbl-ink" /> Google Play
              </a>
              <span>•</span>
              <a
                href={APP_STORE_URL || '#get-app'}
                target={APP_STORE_URL ? '_blank' : undefined}
                rel={APP_STORE_URL ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!APP_STORE_URL) {
                    e.preventDefault();
                    document.getElementById('get-app')?.scrollIntoView({ behavior: 'smooth' });
                    showComingSoon('Apple App Store');
                  }
                }}
                className="inline-flex items-center gap-1.5 hover:text-black transition cursor-pointer"
              >
                <Apple className="w-3.5 h-3.5 fill-inbbl-ink" /> App Store
              </a>
            </div>
            <p>© 2026 Friends Universe Private Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};
