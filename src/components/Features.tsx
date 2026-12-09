import React from 'react';
import { ArrowRight, Users, HeartHandshake, CalendarPlus, CalendarCheck } from 'lucide-react';

export const Features: React.FC = () => {
  const cards = [
    {
      title: 'Connect',
      tag: '01',
      desc: 'Meet genuine people nearby who share your vibe, language, and interests without awkward cold intros.',
      cta: 'Find your vibe',
      image: '/assets/inbbl-feature-connect.jpg',
      alt: 'Connect with verified people nearby on Inbbl',
      icon: Users,
    },
    {
      title: 'Make Friends',
      tag: '02',
      desc: 'Turn conversations, chats, and shared moments into real, lasting friendships across your city.',
      cta: 'Grow your circle',
      image: '/assets/inbbl-feature-friends.jpg',
      alt: 'Make lasting friendships on Inbbl',
      icon: HeartHandshake,
    },
    {
      title: 'Host Event',
      tag: '03',
      desc: 'Plan coffee meetups, game nights, weekend walks, or hobby hangouts in seconds and invite your circle.',
      cta: 'Start a meetup',
      image: '/assets/inbbl-feature-host.jpg',
      alt: 'Host local meetups and hangouts on Inbbl',
      icon: CalendarPlus,
    },
    {
      title: 'Join Event',
      tag: '04',
      desc: 'Discover local events happening around you, RSVP in one tap, and turn online connections into offline memories.',
      cta: 'Explore events',
      image: '/assets/inbbl-feature-join.jpg',
      alt: 'Join nearby events and map hangouts on Inbbl',
      icon: CalendarCheck,
    },
  ];

  return (
    <section id="features" className="scroll-mt-20 py-10 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-14 text-center lg:text-left mx-auto lg:mx-0">
          <span className="inline-block text-black text-xs font-extrabold uppercase tracking-widest">
            The Inbbl Experience
          </span>
          <h2 className="text-[1.75rem] sm:text-5xl font-extrabold text-inbbl-ink mt-2.5 sm:mt-3 tracking-tight leading-[1.08]">
            Built for genuine connection.
          </h2>
          <p className="text-sm sm:text-base lg:text-[17px] text-stone-600 mt-2.5 sm:mt-3 leading-relaxed font-medium">
            Connect, make friends, host events, and join gatherings in your city - without the vanity metrics or endless feeds.
          </p>
        </div>

        {/* 4 Attractive Feature Cards (1-col Mobile, 2x2 Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="group bg-gradient-to-br from-[#DACFFF] via-[#CDBBFF] to-[#C2ADFF] rounded-[20px] sm:rounded-[30px] p-3.5 sm:p-5 lg:p-6 flex flex-col ring-1 ring-inset ring-white/50 shadow-[0_12px_32px_rgba(100,70,210,0.08)] hover:shadow-[0_22px_48px_rgba(100,70,210,0.16)] hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Full-Bleed Clear Rectangle Photo */}
                <div className="rounded-[14px] sm:rounded-[20px] overflow-hidden aspect-[16/9] w-full bg-stone-100 shadow-sm ring-1 ring-black/5">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out select-none"
                  />
                </div>

                {/* Card Body & Left-Aligned Typography */}
                <div className="pt-4 sm:pt-6 pb-1.5 sm:pb-3 px-1 sm:px-2 flex-1 flex flex-col justify-between gap-3.5 sm:gap-5 text-left">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/80 text-inbbl-purple flex items-center justify-center shadow-sm shrink-0">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </span>
                        <h3 className="font-fancy italic text-[24px] sm:text-[32px] lg:text-[36px] font-bold text-inbbl-ink tracking-normal leading-tight">
                          {card.title}
                        </h3>
                      </div>
                      <span className="font-fancy italic text-xs sm:text-sm font-bold text-inbbl-ink/55 tracking-widest">
                        {card.tag}
                      </span>
                    </div>

                    <p className="font-serif text-[16px] sm:text-[18.5px] lg:text-[20px] text-inbbl-ink/90 leading-[1.45] sm:leading-[1.5] font-semibold">
                      {card.desc}
                    </p>
                  </div>

                  <div>
                    <a
                      href="#get-app"
                      className="font-fancy italic inline-flex items-center gap-1.5 text-[15px] sm:text-base font-bold text-inbbl-ink underline underline-offset-4 hover:opacity-75 transition"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
