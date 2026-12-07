import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Heart, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GoldDivider, JaimalaMandala } from './RoyalOrnaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const HeroSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(WEDDING_DATA.couple.weddingDateISO).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative z-20 mx-auto max-w-4xl px-4 pt-10 pb-14 sm:pt-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="jharokha-arch border-2 border-[#C59B27]/60 bg-[#FDF8F2]/90 px-5 pt-12 pb-10 sm:px-12 sm:pt-16 sm:pb-14 text-center shadow-[0_18px_50px_rgba(94,17,40,0.10)] backdrop-blur-xs"
      >
        {/* Sacred Invocation */}
        <p className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.26em] text-[#8B1E3F]">
          {WEDDING_DATA.invocation}
        </p>

        <JaimalaMandala className="mx-auto my-5 h-36 w-36 sm:h-44 sm:w-44" />

        <p className="font-serif-elegant text-lg sm:text-xl italic text-[#6B4A35]">
          With the heavenly blessings of our elders, we cordially request the honour of your gracious presence at the auspicious wedding of
        </p>

        {/* Couple Names */}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          <h1 className="font-royal text-4xl sm:text-6xl font-bold tracking-wide text-[#8B1E3F]">
            {WEDDING_DATA.couple.bride.firstName}
          </h1>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B27]/50 bg-[#F7EFE4] font-serif-elegant text-2xl italic text-[#C59B27]">
            &amp;
          </span>
          <h1 className="font-royal text-4xl sm:text-6xl font-bold tracking-wide text-[#8B1E3F]">
            {WEDDING_DATA.couple.groom.firstName}
          </h1>
        </div>

        <GoldDivider />

        {/* Bride & Groom Lineage Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 text-center">
          {/* Bride Card */}
          <div className="rounded-2xl border border-[#C59B27]/40 bg-[#F7EFE4]/75 p-5 shadow-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E3F]/10 px-3 py-1 font-cinzel text-[11px] font-semibold uppercase tracking-widest text-[#8B1E3F]">
              <Sparkles className="h-3 w-3" /> The Bride
            </span>
            <h2 className="font-serif-elegant mt-2 text-2xl sm:text-3xl font-bold text-[#5E1128]">
              {WEDDING_DATA.couple.bride.fullName}
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C3D2E]">
              {WEDDING_DATA.couple.bride.parents}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#7A5638]">
              {WEDDING_DATA.couple.bride.grandparents}
            </p>
            <p className="mt-3 font-cinzel text-xs font-semibold tracking-wider text-[#2D5A27]">
              {WEDDING_DATA.couple.bride.hometown}
            </p>
          </div>

          {/* Groom Card */}
          <div className="rounded-2xl border border-[#C59B27]/40 bg-[#F7EFE4]/75 p-5 shadow-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E3F]/10 px-3 py-1 font-cinzel text-[11px] font-semibold uppercase tracking-widest text-[#8B1E3F]">
              <Heart className="h-3 w-3" /> The Groom
            </span>
            <h2 className="font-serif-elegant mt-2 text-2xl sm:text-3xl font-bold text-[#5E1128]">
              {WEDDING_DATA.couple.groom.fullName}
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C3D2E]">
              {WEDDING_DATA.couple.groom.parents}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#7A5638]">
              Brother of {WEDDING_DATA.couple.groom.brother}
            </p>
            <p className="mt-3 font-cinzel text-xs font-semibold tracking-wider text-[#2D5A27]">
              {WEDDING_DATA.couple.groom.hometown}
            </p>
          </div>
        </div>

        {/* Save The Date Banner */}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#C59B27] bg-gradient-to-r from-[#8B1E3F] to-[#69132D] px-6 py-2.5 text-[#FDF8F2] shadow-md">
          <Calendar className="h-4 w-4 text-[#F2DC94]" />
          <span className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.18em]">
            WEDDING DAY • WEDNESDAY, 20 JANUARY 2027
          </span>
        </div>

        {/* Live Countdown */}
        <div className="mt-8">
          <p className="font-cinzel text-xs uppercase tracking-[0.24em] text-[#7A5638]">
            Counting Down to Forever
          </p>
          <div className="mt-3 grid grid-cols-4 gap-2.5 sm:mx-auto sm:max-w-md sm:gap-4">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#C59B27]/50 bg-[#F7EFE4] py-3 px-2 shadow-xs"
              >
                <div className="font-royal text-2xl sm:text-3xl font-bold text-[#8B1E3F]">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="mt-0.5 font-cinzel text-[10px] uppercase tracking-widest text-[#6B4A35]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};