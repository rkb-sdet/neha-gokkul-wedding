import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Lock, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { COPY, type Language } from '../data/translations';
import { FloralCorner, GoldDivider, HangingToran, JaimalaMandala } from './RoyalOrnaments';
import { ScratchDateCard } from './ScratchDateCard';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const HeroSection = ({ language, isOpened }: { language: Language; isOpened: boolean }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isDateRevealed, setIsDateRevealed] = useState(false);
  const copy = COPY[language].hero;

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
    <section className="relative z-20 mx-auto max-w-4xl px-4 pt-2 pb-14 sm:pt-4">
      <HangingToran />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85 }}
        className="relative overflow-hidden jharokha-arch border-2 border-[#C59B27]/65 bg-[#FDF8F2]/92 px-5 pt-14 pb-10 sm:px-12 sm:pt-18 sm:pb-14 text-center shadow-[0_20px_55px_rgba(94,17,40,0.12)] backdrop-blur-xs"
      >
        <FloralCorner position="bl" />
        <FloralCorner position="br" />

        {/* Sacred Invocation */}
        <motion.p
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.26em] text-[#8B1E3F]"
        >
          {copy.invocation}
        </motion.p>

        <JaimalaMandala className="my-5 h-40 w-40 sm:h-48 sm:w-48" />

        <p className="font-serif-elegant mx-auto max-w-xl text-lg sm:text-xl italic text-[#6B4A35]">
          {copy.invitation}
        </p>

        {/* Couple Names */}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          <motion.h1
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="font-royal text-4xl sm:text-6xl font-bold tracking-wide text-[#8B1E3F]"
          >
            {copy.brideFirstName}
          </motion.h1>

          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B27]/60 bg-[#F7EFE4] font-serif-elegant text-2xl italic text-[#C59B27] shadow-xs"
          >
            &amp;
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="font-royal text-4xl sm:text-6xl font-bold tracking-wide text-[#8B1E3F]"
          >
            {copy.groomFirstName}
          </motion.h1>
        </div>

        <GoldDivider />

        {/* Arched Bride & Groom Lineage Cards with Corner Roses */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-7 text-center">
          {/* Bride Arched Card with Top-Left Blush Rose */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative rounded-t-[135px] rounded-b-2xl border border-[#C59B27]/60 bg-gradient-to-b from-[#F9F3E6] to-[#F3E7D2] px-6 pt-12 pb-6 shadow-[0_10px_28px_rgba(94,17,40,0.08)] transition-shadow hover:shadow-md"
          >
            {/* Inner Arch Border */}
            <div className="pointer-events-none absolute inset-1.5 rounded-t-[128px] rounded-b-xl border border-[#C59B27]/35" />

            {/* Top-Left Watercolor Blush Rose */}
            <img
              src="/images/ceremonies/bride-rose.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-3 sm:left-5 h-24 w-24 sm:h-28 sm:w-28 object-contain mix-blend-multiply select-none"
            />

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E3F]/10 px-3 py-1 font-cinzel text-[10px] font-semibold uppercase tracking-widest text-[#8B1E3F]">
              <Sparkles className="h-3 w-3" /> {copy.bride}
            </span>
            <h2 className="font-serif-elegant mt-2 text-2xl sm:text-3xl font-bold italic text-[#8B1E3F]">
              {copy.brideFullName}
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5C3D2E]">
              {copy.brideParents}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#7A5638]">
              {copy.brideGrandparents}
            </p>
            <p className="mt-3 font-cinzel text-xs font-semibold tracking-wider text-[#2D5A27]">
              {copy.brideHometown}
            </p>
          </motion.div>

          {/* Groom Arched Card with Top-Right Peach Rose */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative rounded-t-[135px] rounded-b-2xl border border-[#C59B27]/60 bg-gradient-to-b from-[#F9F3E6] to-[#F3E7D2] px-6 pt-12 pb-6 shadow-[0_10px_28px_rgba(94,17,40,0.08)] transition-shadow hover:shadow-md"
          >
            {/* Inner Arch Border */}
            <div className="pointer-events-none absolute inset-1.5 rounded-t-[128px] rounded-b-xl border border-[#C59B27]/35" />

            {/* Top-Right Watercolor Peach Rose */}
            <img
              src="/images/ceremonies/groom-rose.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 right-3 sm:right-5 h-24 w-24 sm:h-28 sm:w-28 object-contain mix-blend-multiply select-none"
            />

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E3F]/10 px-3 py-1 font-cinzel text-[10px] font-semibold uppercase tracking-widest text-[#8B1E3F]">
              <Heart className="h-3 w-3" /> {copy.groom}
            </span>
            <h2 className="font-serif-elegant mt-2 text-2xl sm:text-3xl font-bold italic text-[#8B1E3F]">
              {copy.groomFullName}
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5C3D2E]">
              {copy.groomParents}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#7A5638]">
              {language === 'hi'
                ? `${copy.groomBrother} ${copy.brotherOf}`
                : `${copy.brotherOf} ${copy.groomBrother}`}
            </p>
            <p className="mt-3 font-cinzel text-xs font-semibold tracking-wider text-[#2D5A27]">
              {copy.groomHometown}
            </p>
          </motion.div>
        </div>

        {/* Interactive Scratch-to-Reveal Date Card */}
        <ScratchDateCard
          isRevealed={isDateRevealed}
          onReveal={() => setIsDateRevealed(true)}
          language={language}
          invitationOpen={isOpened}
        />

        {/* Live Countdown (Locked/Blurred until Date is Scratched) */}
        <div className="mt-8">
          <p className="font-cinzel text-xs uppercase tracking-[0.24em] text-[#7A5638]">
            {copy.countdown}
          </p>

          <div className="relative mt-3 sm:mx-auto sm:max-w-md">
            <div
              className={`grid grid-cols-4 gap-2.5 sm:gap-4 transition-all duration-700 ${
                isDateRevealed ? 'blur-0 opacity-100 scale-100' : 'blur-sm opacity-45 scale-[0.98] select-none'
              }`}
            >
              {[
                { label: copy.days, value: timeLeft.days },
                { label: copy.hours, value: timeLeft.hours },
                { label: copy.minutes, value: timeLeft.minutes },
                { label: copy.seconds, value: timeLeft.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#C59B27]/55 bg-[#F7EFE4] py-3 px-2 shadow-xs"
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

            {!isDateRevealed && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/70 bg-[#FDF8F2]/95 px-3.5 py-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-wider text-[#8B1E3F] shadow-sm">
                  <Lock className="h-3 w-3 text-[#C59B27]" />
                  {copy.unlock}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};