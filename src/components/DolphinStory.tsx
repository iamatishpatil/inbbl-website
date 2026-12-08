import React from 'react';

export const DolphinStory: React.FC = () => {
  return (
    <section id="why-dolphin" className="scroll-mt-20 py-14 sm:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
        
        {/* Left Side: Bumble-Style Quote Mark + Justified Quoted Why Dolphins Copy + Pill CTA */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left max-w-[640px] mx-auto lg:mx-0">
          {/* Geometric Double Quote Mark */}
          <div className="flex justify-start" aria-hidden="true">
            <div className="inline-flex items-center gap-1.5">
              <span className="w-1.5 sm:w-2 h-4 sm:h-5 bg-inbbl-ink rounded-[2px]" />
              <span className="w-1.5 sm:w-2 h-4 sm:h-5 bg-inbbl-ink rounded-[2px]" />
            </div>
          </div>

          <blockquote className="text-[15.5px] sm:text-[19px] lg:text-[21px] font-semibold text-inbbl-ink leading-[1.55] tracking-normal text-justify [text-justify:inter-word] pl-[0.42em] -indent-[0.42em]">
            "In nature, dolphins stay playfully connected across vast waters through sound and empathy. That is the heartbeat of Inbble in a noisy world."
          </blockquote>

          <p className="text-sm sm:text-[15px] text-stone-600 font-medium pl-[7px] sm:pl-[8px] lg:pl-[9px]">
            Why a Dolphin? - Social, Flow & Friendship
          </p>

          <div className="pt-1 sm:pt-2 pl-[7px] sm:pl-[8px] lg:pl-[9px]">
            <a
              href="#get-app"
              className="inline-flex items-center justify-center bg-inbbl-ink hover:bg-black text-white font-bold text-xs sm:text-sm px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition shadow-sm"
            >
              Get Inbble
            </a>
          </div>
        </div>

        {/* Right Side: Rounded Square Dolphin Visual Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] aspect-square rounded-[24px] sm:rounded-[28px] overflow-hidden bg-stone-100 shadow-md">
            <img
              src="/assets/inbble-dolphins.jpg"
              alt="Playful dolphins swimming side by side representing Inbble"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 select-none"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
