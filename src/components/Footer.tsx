import React, { useState } from 'react';
import { Apple, Play } from 'lucide-react';
import { InbblLogo } from './InbblLogo';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const [storeNotice, setStoreNotice] = useState<string | null>(null);

  const APP_STORE_URL = import.meta.env.VITE_APP_STORE_URL || '';
  const PLAY_STORE_URL = import.meta.env.VITE_PLAY_STORE_URL || '';

  const handleStoreClick = (e: React.MouseEvent, storeName: string, url: string) => {
    if (!url) {
      e.preventDefault();
      setStoreNotice(`Inbble is on ${storeName}. Add your live store URL to link directly.`);
      window.setTimeout(() => setStoreNotice(null), 3500);
    }
  };

  return (
    <>
      {/* Bottom Download CTA Section (Matches Hero Brand Palette) */}
      <section id="get-app" className="scroll-mt-20 py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-[#CDBBFF] via-[#C6B1FF] to-[#BFA8FF] text-inbbl-ink">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 text-center space-y-6 sm:space-y-7">
          
          <div className="flex justify-center">
            <InbblLogo
              variant="mark"
              size="md"
              className="w-12 h-16 sm:w-14 sm:h-20 hover:scale-105 transition-transform drop-shadow-[0_14px_28px_rgba(45,20,115,0.2)]"
            />
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-inbbl-ink/75">
              Now on Play Store & App Store
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.06] text-inbbl-ink">
              Your people are already out there.
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-inbbl-ink/80 max-w-lg mx-auto leading-relaxed font-medium">
              Connect, make friends, host and join real-world events near you. Download Inbble on Google Play and the Apple App Store.
            </p>
          </div>

          {/* Official-Style Google Play & Apple App Store Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2">
            <a
              href={PLAY_STORE_URL || '#get-app'}
              target={PLAY_STORE_URL ? '_blank' : undefined}
              rel={PLAY_STORE_URL ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleStoreClick(e, 'Google Play Store', PLAY_STORE_URL)}
              className="w-full sm:w-auto min-w-[210px] bg-inbbl-ink hover:bg-black text-white px-6 py-3.5 rounded-2xl inline-flex items-center justify-center sm:justify-start gap-3.5 transition shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <Play className="w-6 h-6 fill-white shrink-0" />
              <div className="text-left leading-tight">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-stone-300">
                  Get it on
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
              className="w-full sm:w-auto min-w-[210px] bg-inbbl-ink hover:bg-black text-white px-6 py-3.5 rounded-2xl inline-flex items-center justify-center sm:justify-start gap-3.5 transition shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <Apple className="w-7 h-7 fill-white shrink-0" />
              <div className="text-left leading-tight">
                <span className="block text-[10px] font-semibold tracking-wide text-stone-300">
                  Download on the
                </span>
                <span className="block text-base font-extrabold tracking-tight">
                  App Store
                </span>
              </div>
            </a>
          </div>

          {storeNotice && (
            <p className="inline-block bg-white/85 text-inbbl-ink text-xs font-bold px-4 py-2 rounded-full shadow-sm">
              {storeNotice}
            </p>
          )}

        </div>
      </section>

      {/* Clean Responsive Footer */}
      <footer className="py-10 sm:py-12 bg-white text-stone-600 text-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Brand */}
            <a href="#" className="flex items-center gap-2.5 group">
              <InbblLogo variant="mark" size="xs" className="w-5 h-7" />
              <span className="font-display font-bold text-inbbl-ink text-lg">Inbble</span>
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
              <a href="mailto:support@inbble.com" className="hover:text-black transition">Contact</a>
            </div>
          </div>

          {/* Bottom Bar: Store Availability & Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 text-stone-500 text-center sm:text-left">
            <div className="flex items-center gap-3 font-semibold text-inbbl-ink/80">
              <span className="inline-flex items-center gap-1.5">
                <Play className="w-3 h-3 fill-inbbl-ink" /> Google Play
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5">
                <Apple className="w-3.5 h-3.5 fill-inbbl-ink" /> App Store
              </span>
            </div>
            <p>© 2026 Friends Universe Private Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};
