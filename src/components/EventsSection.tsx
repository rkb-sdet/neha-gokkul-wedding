import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { WEDDING_DATA, type WeddingEvent } from '../data/weddingData';
import { COPY, type Language } from '../data/translations';

interface ThemeStyle {
  splash: string;
  imageFile: string;
}

const EVENT_THEMES: Record<string, ThemeStyle> = {
  'ganesh-pujan': {
    splash: 'radial-gradient(circle at 50% 50%, rgba(245, 194, 66, 0.42) 0%, rgba(235, 145, 52, 0.20) 50%, transparent 75%)',
    imageFile: '/images/ceremonies/ganesh.png',
  },
  haldi: {
    splash: 'radial-gradient(circle at 50% 50%, rgba(250, 212, 72, 0.55) 0%, rgba(245, 184, 46, 0.26) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/haldi.png',
  },
  'sneh-bhoj': {
    splash: 'radial-gradient(circle at 50% 50%, rgba(244, 179, 147, 0.48) 0%, rgba(226, 132, 105, 0.22) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/bhoj.png',
  },
  sangeet: {
    splash: 'radial-gradient(circle at 50% 50%, rgba(145, 224, 224, 0.52) 0%, rgba(112, 198, 206, 0.25) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/sangeet.png',
  },
  mehendi: {
    splash: 'radial-gradient(circle at 50% 50%, rgba(154, 235, 138, 0.55) 0%, rgba(122, 212, 114, 0.26) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/mehendi.png',
  },
  'swaruchi-bhoj': {
    splash: 'radial-gradient(circle at 50% 50%, rgba(242, 190, 130, 0.48) 0%, rgba(217, 142, 72, 0.22) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/bhoj.png',
  },
  'shubh-vivah': {
    splash: 'radial-gradient(circle at 50% 50%, rgba(247, 206, 70, 0.55) 0%, rgba(227, 168, 43, 0.26) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/vivah.png',
  },
  'swagat-samaroh': {
    splash: 'radial-gradient(circle at 50% 50%, rgba(242, 187, 205, 0.58) 0%, rgba(224, 148, 174, 0.26) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/reception.png',
  },
  'shubh-vidaai': {
    splash: 'radial-gradient(circle at 50% 50%, rgba(235, 176, 194, 0.54) 0%, rgba(212, 142, 164, 0.24) 52%, transparent 76%)',
    imageFile: '/images/ceremonies/vidaai.png',
  },
};

const RoseLineDivider = () => (
  <div className="my-3 flex items-center justify-center gap-2.5">
    <span className="h-[1px] w-16 sm:w-24 bg-[#C59B27]/70" />
    <svg width="34" height="24" viewBox="0 0 34 24" fill="none" className="text-[#B8891E]">
      <path d="M9 12 C4 9, 2 13, 8 15" stroke="currentColor" strokeWidth="1.1" />
      <path d="M25 12 C30 9, 32 13, 26 15" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="17" cy="12" r="6.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M13 12 C13 9, 21 9, 21 12 C21 15, 14 15, 14 12" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="17" cy="12" r="1.6" fill="currentColor" />
    </svg>
    <span className="h-[1px] w-16 sm:w-24 bg-[#C59B27]/70" />
  </div>
);

const CeremonyArtwork = ({ eventId, imageFile }: { eventId: string; imageFile: string }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={imageFile}
        alt={eventId}
        onError={() => setImgFailed(true)}
        className="h-36 w-44 sm:h-44 sm:w-56 object-contain object-bottom mix-blend-multiply select-none"
      />
    );
  }

  return (
    <svg viewBox="0 0 180 140" className="h-32 w-40 sm:h-36 sm:w-48 opacity-85" fill="none">
      <ellipse cx="95" cy="112" rx="68" ry="20" fill="#F5C242" fillOpacity="0.35" />
      <path d="M52 94 C54 118, 136 118, 138 94 Z" fill="#C59B27" />
      <path d="M95 46 C108 66, 108 82, 95 92 C82 82, 82 66, 95 46 Z" fill="#E08E26" />
      <circle cx="95" cy="76" r="6" fill="#F2DC94" />
    </svg>
  );
};

const localizedDate = (date: string, language: Language) => {
  if (language === 'en') return date;
  const [day, month, year] = date.split(' ');
  return `${toHindiDigits(day)} ${COPY.hi.events.months[month] || month} ${toHindiDigits(year)}`;
};

const toHindiDigits = (value: string) => value.replace(/\d/g, (digit) => '०१२३४५६७८९'[Number(digit)]);

const localizedTime = (time: string, language: Language) => {
  if (language === 'en') return time;
  return toHindiDigits(time.replace(' AM', ' पूर्वाह्न').replace(' PM', ' अपराह्न'));
};

export const EventsSection = ({ language }: { language: Language }) => {
  const copy = COPY[language].events;
  const reduceMotion = useReducedMotion();
  const haldwaniEvents = WEDDING_DATA.events.filter((e) => e.venueId === 'haldwani');
  const krishnagiriEvents = WEDDING_DATA.events.filter((e) => e.venueId === 'krishnagiri');

  const renderChapter = (
    chapterLabel: string,
    chapterTitle: string,
    venueKey: 'haldwani' | 'krishnagiri',
    items: WeddingEvent[]
  ) => {
    const venue = WEDDING_DATA.venues[venueKey];
    const venueName = copy.venues[venueKey];

    return (
      <div className="mb-16 last:mb-0">
        {/* Chapter & Venue Sub-header */}
        <div className="mx-auto mb-10 max-w-xl rounded-2xl border border-[#C59B27]/55 bg-[#FDF8F2]/90 px-5 py-4 text-center shadow-xs">
          <p className="font-cinzel text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B1E3F]">
            {chapterLabel}
          </p>
          <h3 className="font-royal mt-1 text-2xl sm:text-3xl font-bold text-[#5E1128]">
            {chapterTitle}
          </h3>
          <p className="mt-1 font-serif-elegant text-base sm:text-lg font-semibold text-[#2D5A27]">
            {venueName}
          </p>
          <p className="text-xs text-[#6B4A35]">{copy.addresses[venueKey]}</p>
        </div>

        {/* Vertical Stack of Watercolor Ceremony Cards */}
        <div className="mx-auto flex max-w-xl flex-col gap-14">
          {items.map((event, idx) => {
            const theme = EVENT_THEMES[event.id] || EVENT_THEMES['shubh-vivah'];

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -5, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
                whileTap={reduceMotion ? undefined : { scale: 0.995 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className="group relative"
              >
                {/* Soft Watercolor Paint Splash Behind Card */}
                <div
                  aria-hidden="true"
                  style={{ background: theme.splash }}
                  className="pointer-events-none absolute -inset-x-8 -inset-y-7 rounded-full blur-xl"
                />

                {/* Decorative Tilted Backing Cards */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-2 top-1.5 bottom-1.5 -rotate-2 rounded-2xl border border-[#C59B27]/65 bg-[#F5ECDD] shadow-sm transition-transform duration-300 group-hover:-rotate-1"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-1.5 top-1 bottom-1 rotate-2 rounded-2xl border border-[#C59B27]/75 bg-[#F8F0E3] shadow-sm transition-transform duration-300 group-hover:rotate-1"
                />

                {/* Main Textured Parchment Card */}
                <div className="relative z-10 overflow-hidden rounded-2xl border-2 border-[#C59B27] bg-gradient-to-br from-[#FBF6EC] via-[#F6EBD9] to-[#EFE0C6] p-6 sm:p-8 text-left shadow-[0_16px_40px_rgba(74,26,38,0.14)] transition-shadow duration-300 motion-reduce:transition-none group-hover:shadow-[0_22px_48px_rgba(74,26,38,0.2)]">
                  <div className="pointer-events-none absolute inset-1.5 z-20 rounded-xl border border-[#C59B27]/45" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-white/35 via-transparent to-[#C59B27]/10 opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-100" />

                  {/* Card Title + Rose Divider */}
                  <div className="relative z-10 text-center">
                    <h4 className="font-serif-elegant text-3xl sm:text-4xl font-bold text-[#8B1E3F]">
                      {copy.titles[event.id] || event.title}
                    </h4>
                    <RoseLineDivider />
                  </div>

                  {/* Left Event Details + Bottom-Right Watercolor Painting */}
                  <div className="relative z-10 mt-4 min-h-[155px] sm:min-h-[175px]">
                    <div className="relative z-10 max-w-[60%] sm:max-w-[56%] space-y-2.5">
                      <p className="font-serif-elegant text-xl sm:text-2xl font-bold text-[#8B1E3F]">
                        {language === 'hi' ? copy.weekdays[event.day] : event.day.slice(0, 3)}, {localizedDate(event.date, language)}
                      </p>
                      <p className="font-cinzel text-sm sm:text-base font-semibold text-[#7A5638]">
                        {localizedTime(event.time, language)}
                      </p>

                      {/* Venue Pin Button */}
                      <a
                        href={venue.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-3 inline-flex items-start gap-2.5 text-left"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#C59B27] bg-[#FDF8F2]/85 text-[#8B1E3F] transition group-hover:bg-[#8B1E3F] group-hover:text-[#FDF8F2]">
                          <MapPin className="h-4 w-4" />
                        </span>
                        <span className="font-serif-elegant text-base sm:text-lg font-semibold leading-snug text-[#5E1128] underline decoration-[#C59B27]/60 underline-offset-4 group-hover:text-[#8B1E3F]">
                          {venueName}
                        </span>
                      </a>

                      {event.dressCode && (
                        <p className="pt-1 text-xs italic text-[#2D5A27]">
                          {copy.dressCode} {copy.attire[event.id] || event.dressCode}
                        </p>
                      )}
                    </div>

                    {/* Bottom-Right Painted Artwork */}
                    <div className="pointer-events-none absolute -right-3 -bottom-5 sm:-right-4 sm:-bottom-6">
                      <CeremonyArtwork eventId={event.id} imageFile={theme.imageFile} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="events" className="relative z-20 mx-auto max-w-4xl px-4 py-12 text-center">
      <p className="font-cinzel text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8B1E3F]">
        {copy.eyebrow}
      </p>
      <h2 className="font-serif-elegant mt-1 text-4xl sm:text-5xl font-bold text-[#8B1E3F]">
        {copy.title}
      </h2>
      <RoseLineDivider />

      <div className="mt-10">
        {renderChapter(
          copy.chapterOne,
          copy.haldwaniTitle,
          'haldwani',
          haldwaniEvents
        )}

        {renderChapter(
          copy.chapterTwo,
          copy.krishnagiriTitle,
          'krishnagiri',
          krishnagiriEvents
        )}
      </div>
    </section>
  );
};