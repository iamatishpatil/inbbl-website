import React, { useEffect, useRef, useState } from 'react';

type CardPhase = 'default' | 'card1' | 'card2' | 'card3';

export const Showcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<CardPhase>('default');
  const timeoutsRef = useRef<number[]>([]);

  const clearSequence = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setPhase('default');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          clearSequence();
          setPhase('card1');

          const t1 = window.setTimeout(() => setPhase('card2'), 950);
          const t2 = window.setTimeout(() => setPhase('card3'), 2050);
          const t3 = window.setTimeout(() => setPhase('default'), 3150);

          timeoutsRef.current = [t1, t2, t3];
        } else {
          clearSequence();
          setPhase('default');
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      clearSequence();
      observer.disconnect();
    };
  }, []);

  const cards = [
    {
      id: 'card1' as const,
      src: '/assets/inbble-card-1.jpg',
      alt: 'Outdoors meetup on Inbble',
      styles: {
        default: { left: '0%', zIndex: 30, transform: 'translateY(-50%) scale(1)', opacity: 1 },
        card1: { left: '4%', zIndex: 40, transform: 'translateY(-50%) scale(1.03)', opacity: 1 },
        card2: { left: '0%', zIndex: 20, transform: 'translateY(-50%) scale(0.82)', opacity: 0.85 },
        card3: { left: '0%', zIndex: 10, transform: 'translateY(-50%) scale(0.76)', opacity: 0.8 },
      },
    },
    {
      id: 'card2' as const,
      src: '/assets/inbble-card-2.jpg',
      alt: 'Running club event on Inbble',
      styles: {
        default: { left: '26%', zIndex: 20, transform: 'translateY(-50%) scale(0.84)', opacity: 1 },
        card1: { left: '32%', zIndex: 20, transform: 'translateY(-50%) scale(0.84)', opacity: 0.95 },
        card2: { left: '23%', zIndex: 40, transform: 'translateY(-50%) scale(1.02)', opacity: 1 },
        card3: { left: '20%', zIndex: 20, transform: 'translateY(-50%) scale(0.84)', opacity: 0.85 },
      },
    },
    {
      id: 'card3' as const,
      src: '/assets/inbble-card-3.jpg',
      alt: 'Dog parent meetup on Inbble',
      styles: {
        default: { left: '46%', zIndex: 10, transform: 'translateY(-50%) scale(0.68)', opacity: 1 },
        card1: { left: '50%', zIndex: 10, transform: 'translateY(-50%) scale(0.72)', opacity: 0.9 },
        card2: { left: '46%', zIndex: 10, transform: 'translateY(-50%) scale(0.82)', opacity: 0.85 },
        card3: { left: '43%', zIndex: 40, transform: 'translateY(-50%) scale(1.02)', opacity: 1 },
      },
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="scroll-mt-20 py-14 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 items-center">
        
        {/* Left Side: Editorial Headline + Subcopy + Pill CTA */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-center lg:text-left">
          <h2 className="text-[2rem] sm:text-5xl lg:text-[62px] xl:text-[68px] font-extrabold text-inbbl-ink leading-[1.06] sm:leading-[1.03] tracking-tight max-w-md sm:max-w-lg mx-auto lg:mx-0">
            We exist to turn strangers into real friends.
          </h2>
          <p className="text-sm sm:text-lg lg:text-[19px] text-stone-600 leading-relaxed max-w-md sm:max-w-lg mx-auto lg:mx-0 font-medium">
            Connect with people nearby, show up at local events, and build friendships that last offline.
          </p>
          <div className="pt-1 sm:pt-2">
            <a
              href="#get-app"
              className="inline-flex items-center justify-center bg-inbbl-ink hover:bg-black text-white font-bold text-xs sm:text-base px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition shadow-sm"
            >
              Download Inbble
            </a>
          </div>
        </div>

        {/* Right Side: Proportional Animated 3-Card Photo Stack (reveals all 3 on section enter, then settles to default) */}
        <div className="lg:col-span-7 flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-[340px] sm:max-w-[520px] lg:max-w-[660px] aspect-[5/4] sm:aspect-[4/3]">
            {cards.map((card) => {
              const currentStyle = card.styles[phase];
              return (
                <div
                  key={card.id}
                  style={{
                    left: currentStyle.left,
                    zIndex: currentStyle.zIndex,
                    transform: currentStyle.transform,
                    opacity: currentStyle.opacity,
                  }}
                  className="absolute top-1/2 w-[54%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-stone-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="w-full h-full object-cover select-none"
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
