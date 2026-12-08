import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#CDBBFF] via-[#C6B1FF] to-[#BFA8FF] min-h-[calc(100svh-68px)] sm:min-h-[calc(100svh-84px)] flex flex-col items-center justify-center overflow-hidden px-4 sm:px-10 lg:px-16 py-10 sm:py-16">
      
      {/* Centerpiece: Tightly Cropped 3D Logo directly on logo-violet bg + Monumental Inbble Wordmark */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-col items-center justify-center gap-5 sm:gap-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7 lg:gap-10 w-full">
          <img
            src="/assets/inbble-logo.png"
            alt="Inbble Logo"
            className="w-24 sm:w-[clamp(6rem,13.5vw,13rem)] h-auto object-contain drop-shadow-[0_18px_36px_rgba(45,20,115,0.22)] select-none shrink-0"
          />
          <h1
            className="font-display font-bold text-inbbl-ink leading-[0.88] tracking-[-0.03em] text-[clamp(4rem,22vw,6.75rem)] sm:text-[clamp(6rem,18vw,17.5rem)] select-none text-center"
          >
            Inbble
          </h1>
        </div>

        <p className="text-sm sm:text-xl font-bold text-inbbl-ink/80 tracking-tight text-center">
          Same world. Closer.
        </p>
      </div>

    </section>
  );
};
