import React, { useState, useRef, useEffect } from 'react';
import { Apple, Play, Sparkles, X, Mail, Phone, Copy, Check, ExternalLink } from 'lucide-react';
import { InbblLogo } from './InbblLogo';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const [storeNotice, setStoreNotice] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const timerRef = useRef<number | null>(null);

  const APP_STORE_URL = import.meta.env.VITE_APP_STORE_URL || '';
  const PLAY_STORE_URL = import.meta.env.VITE_PLAY_STORE_URL || '';

  const CONTACT_EMAIL = 'Shrikant@frienduniverse.in';
  const CONTACT_PHONE = '+91 8087763470';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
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

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback skipped if browser restricts clipboard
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
                <span className="block text-[10px] font-semibold tracking-wide text-stone-300">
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
              <Apple className="w-6 h-6 fill-white shrink-0" />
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
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="hover:text-black transition cursor-pointer font-semibold"
              >
                Contact
              </button>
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

      {/* Interactive Contact Modal (Works on every device & browser) */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setContactOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-5 relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1.5 pr-8">
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-inbbl-purple">
                Contact Inbbl
              </span>
              <h3 id="contact-modal-title" className="text-2xl font-extrabold text-inbbl-ink">
                Friends Universe
              </h3>
              <p className="text-xs text-stone-500 font-medium">
                Reach out to Shrikant Patel for support, feedback, or legal inquiries.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email Card */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-inbbl-light text-inbbl-purple flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Email</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-xs sm:text-sm font-bold text-inbbl-ink hover:text-inbbl-purple truncate block"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-inbbl-ink text-[11px] font-bold text-inbbl-ink transition cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-inbbl-emerald" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-inbbl-light text-inbbl-purple flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Phone</p>
                    <a
                      href="tel:+918087763470"
                      className="text-xs sm:text-sm font-bold text-inbbl-ink hover:text-inbbl-purple truncate block"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_PHONE, 'phone')}
                  aria-label="Copy phone number"
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-inbbl-ink text-[11px] font-bold text-inbbl-ink transition cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-inbbl-emerald" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 bg-inbbl-ink hover:bg-black text-white text-xs font-bold px-4 py-3 rounded-full transition"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Mail App</span>
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(CONTACT_EMAIL)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#CDBBFF] hover:bg-[#BFA8FF] text-inbbl-ink text-xs font-bold px-4 py-3 rounded-full transition"
              >
                <span>Open Gmail</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
