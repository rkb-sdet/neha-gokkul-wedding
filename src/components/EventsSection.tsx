import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Shirt } from 'lucide-react';
import { WEDDING_DATA, type WeddingEvent } from '../data/weddingData';
import { GoldDivider } from './RoyalOrnaments';

function buildGoogleCalendarUrl(event: WeddingEvent) {
  const venue = WEDDING_DATA.venues[event.venueId];
  const title = encodeURIComponent(`${event.title} — Neha & Gokkul's Wedding`);
  const details = encodeURIComponent(`${event.subtitle} | Venue: ${venue.name}, ${venue.address}`);
  const location = encodeURIComponent(`${venue.name}, ${venue.address}`);

  const dateMap: Record<string, string> = {
    'ganesh-pujan': '20270116T023000Z/20270116T040000Z',
    haldi: '20270116T043000Z/20270116T063000Z',
    'sneh-bhoj': '20270116T073000Z/20270116T083000Z',
    sangeet: '20270116T083000Z/20270116T113000Z',
    mehendi: '20270116T123000Z/20270116T143000Z',
    'swaruchi-bhoj': '20270116T143000Z/20270116T163000Z',
    'shubh-vivah': '20270120T043000Z/20270120T083000Z',
    'swagat-samaroh': '20270120T123000Z/20270120T163000Z',
    'shubh-vidaai': '20270121T033000Z/20270121T050000Z',
  };

  const dates = dateMap[event.id] || '20270120T043000Z/20270120T083000Z';
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export const EventsSection = () => {
  const haldwaniEvents = WEDDING_DATA.events.filter((e) => e.venueId === 'haldwani');
  const krishnagiriEvents = WEDDING_DATA.events.filter((e) => e.venueId === 'krishnagiri');

  const renderEventGroup = (
    chapterLabel: string,
    heading: string,
    venueKey: 'haldwani' | 'krishnagiri',
    items: WeddingEvent[]
  ) => {
    const venue = WEDDING_DATA.venues[venueKey];

    return (
      <div className="mb-14 last:mb-0">
        {/* Venue Header Banner */}
        <div className="mx-auto mb-7 max-w-2xl rounded-2xl border border-[#C59B27]/60 bg-gradient-to-b from-[#F7EFE4] to-[#FDF8F2] p-5 sm:p-6 text-center shadow-sm">
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E3F]">
            {chapterLabel}
          </p>
          <h3 className="font-royal mt-1 text-2xl sm:text-3xl font-bold text-[#5E1128]">
            {heading}
          </h3>
          <p className="mt-2 font-serif-elegant text-lg font-semibold text-[#2D5A27]">
            {venue.name}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#6B4A35]">{venue.address}</p>

          <a
            href={venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#8B1E3F] bg-[#8B1E3F] px-5 py-2 text-xs font-medium tracking-wider text-[#FDF8F2] transition hover:bg-[#5E1128]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#F2DC94]" />
            Open Venue in Google Maps
          </a>
        </div>

        {/* Ceremony Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-[#C59B27]/45 bg-[#FDF8F2] p-5 shadow-[0_8px_24px_rgba(94,17,40,0.06)] transition hover:-translate-y-0.5 hover:border-[#8B1E3F]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#8B1E3F]">
                  <span className="rounded-md bg-[#8B1E3F]/10 px-2.5 py-1 font-cinzel font-semibold">
                    {event.day}, {event.date}
                  </span>
                </div>

                <h4 className="font-serif-elegant mt-3 text-2xl font-bold text-[#5E1128]">
                  {event.title}
                </h4>
                <p className="text-xs italic text-[#7A5638]">{event.subtitle}</p>

                <div className="mt-4 space-y-2 border-t border-[#C59B27]/25 pt-3 text-xs text-[#4A2E20]">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#8B1E3F]" />
                    <span className="font-semibold">{event.time}</span>
                  </div>

                  {event.dressCode && (
                    <div className="flex items-center gap-2">
                      <Shirt className="h-3.5 w-3.5 shrink-0 text-[#2D5A27]" />
                      <span>{event.dressCode}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-2">
                <a
                  href={buildGoogleCalendarUrl(event)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#C59B27]/60 bg-[#F7EFE4] px-3 py-2 text-xs font-medium text-[#5E1128] transition hover:bg-[#C59B27]/20"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#8B1E3F]" />
                  Add to Calendar
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="events" className="relative z-20 mx-auto max-w-5xl px-4 py-10">
      <div className="text-center">
        <p className="font-cinzel text-xs uppercase tracking-[0.26em] text-[#8B1E3F]">
          Auspicious Ceremonies
        </p>
        <h2 className="font-royal mt-1 text-3xl sm:text-4xl font-bold text-[#5E1128]">
          Wedding Itinerary
        </h2>
        <GoldDivider />
      </div>

      {renderEventGroup(
        'Chapter I • Pre-Wedding Festivities',
        'Haldwani Celebrations',
        'haldwani',
        haldwaniEvents
      )}

      {renderEventGroup(
        'Chapter II • The Royal Union',
        'Krishnagiri Wedding & Reception',
        'krishnagiri',
        krishnagiriEvents
      )}
    </section>
  );
};