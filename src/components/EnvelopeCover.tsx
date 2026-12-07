import { useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COPY, type Language } from '../data/translations';

interface EnvelopeCoverProps {
  isOpen: boolean;
  onOpen: () => void;
  language: Language;
}

/** Crisp Transparent Royal Line-Art Lord Ganesha Emblem */
const RoyalGaneshVector = () => (
  <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
    <circle cx="60" cy="42" r="24" stroke="#C59B27" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
    <path d="M47 33 L60 15 L73 33 Z" stroke="#8B1E3F" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M51 27 H69 M54 22 H66" stroke="#C59B27" strokeWidth="1.3" />
    <circle cx="60" cy="12" r="2" fill="#C59B27" />
    <path d="M57 36 V42 C57 44, 63 44, 63 42 V36" stroke="#C59B27" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="60" cy="40" r="1.2" fill="#8B1E3F" />
    <path
      d="M45 36 C32 32, 28 48, 36 58 C41 63, 46 58, 47 52"
      stroke="#8B1E3F"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M75 36 C88 32, 92 48, 84 58 C79 63, 74 58, 73 52"
      stroke="#8B1E3F"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M49 45 Q52 43 55 45" stroke="#8B1E3F" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M65 45 Q68 43 71 45" stroke="#8B1E3F" strokeWidth="1.5" strokeLinecap="round" />
    <path
      d="M55 50 C55 62, 57 72, 66 74 C72 75, 75 70, 72 66 C70 64, 67 66, 68 69"
      stroke="#8B1E3F"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M48 54 L44 58" stroke="#C59B27" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M72 54 L76 57" stroke="#C59B27" strokeWidth="1.6" strokeLinecap="round" />
    <path
      d="M36 86 C44 80, 76 80, 84 86 C76 92, 44 92, 36 86 Z"
      stroke="#C59B27"
      strokeWidth="1.5"
    />
    <path d="M44 93 Q60 100 76 93" stroke="#8B1E3F" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** Delicate Rose Line Divider */
const MiniRoseDivider = () => (
  <div className="my-1.5 flex items-center justify-center gap-2">
    <span className="h-[1px] w-10 sm:w-14 bg-[#C59B27]/75" />
    <svg width="24" height="18" viewBox="0 0 24 18" fill="none" className="text-[#C59B27]">
      <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M9 9 C9 6.5, 15 6.5, 15 9 C15 11.5, 10 11.5, 10 9" stroke="currentColor" strokeWidth="1.1" />
      <path d="M5 9 C2 7, 1 10, 5 11 M19 9 C22 7, 23 10, 19 11" stroke="currentColor" strokeWidth="1" />
    </svg>
    <span className="h-[1px] w-10 sm:w-14 bg-[#C59B27]/75" />
  </div>
);

/** Watercolor-Styled Rose Cluster for Wreath & Corners (100% Transparent) */
const RoseCluster = ({
  x,
  y,
  rotate = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* Sage Leaves */}
    <ellipse cx="-26" cy="8" rx="22" ry="8.5" transform="rotate(-24 -26 8)" fill="#7A9A76" fillOpacity="0.62" />
    <ellipse cx="26" cy="-6" rx="22" ry="8.5" transform="rotate(20 26 -6)" fill="#88A884" fillOpacity="0.58" />
    <ellipse cx="-8" cy="24" rx="18" ry="7.5" transform="rotate(42 -8 24)" fill="#6C8C68" fillOpacity="0.55" />

    {/* Main Blush Rose */}
    <circle cx="0" cy="0" r="24" fill="#F6C5D0" fillOpacity="0.72" />
    <circle cx="0" cy="0" r="17" fill="#E89AAE" fillOpacity="0.78" />
    <circle cx="0" cy="0" r="10" fill="#DC7E98" fillOpacity="0.72" />
    <circle cx="0" cy="0" r="4.5" fill="#FBDCE3" />

    {/* Secondary Buds & Petals */}
    <circle cx="-24" cy="-12" r="12" fill="#F4B6C5" fillOpacity="0.78" />
    <circle cx="-24" cy="-12" r="6" fill="#F9D5DE" />
    <circle cx="22" cy="14" r="11" fill="#F5BDCB" fillOpacity="0.75" />
    <circle cx="22" cy="14" r="5" fill="#FBE1E8" />
  </g>
);

/** Transparent Circular Gold-Wire & Blush Rose Wreath (Never shows a white rectangle) */
const TransparentFloralWreath = () => (
  <svg viewBox="0 0 460 460" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
    {/* Double Gold Wire Circles */}
    <circle cx="230" cy="230" r="174" stroke="#C59B27" strokeWidth="1.6" strokeOpacity="0.85" />
    <circle cx="230" cy="230" r="167" stroke="#DFBE5B" strokeWidth="1.1" strokeOpacity="0.75" />
    <ellipse
      cx="230"
      cy="230"
      rx="178"
      ry="169"
      transform="rotate(-12 230 230)"
      stroke="#C59B27"
      strokeWidth="1"
      strokeOpacity="0.5"
    />

    {/* Top-Right & Bottom-Left Wreath Rose Clusters */}
    <RoseCluster x={358} y={102} rotate={25} scale={1.05} />
    <RoseCluster x={102} y={358} rotate={-155} scale={1.05} />
    <RoseCluster x={378} y={285} rotate={75} scale={0.72} />
    <RoseCluster x={82} y={175} rotate={-105} scale={0.72} />
  </svg>
);

export const EnvelopeCover = ({ isOpen, onOpen, language }: EnvelopeCoverProps) => {
  const touchStartYRef = useRef<number | null>(null);
  const triggeredRef = useRef(false);
  const copy = COPY[language].cover;

  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('to')?.trim() || '';
  }, []);

  const triggerZoomOpen = () => {
    if (triggeredRef.current || isOpen) return;
    triggeredRef.current = true;

    confetti({
      particleCount: 65,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#8B1E3F', '#C59B27', '#F2DC94', '#D95377'],
    });

    onOpen();
  };

  useEffect(() => {
    if (isOpen) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 10) triggerZoomOpen();
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      if (Math.abs(touchStartYRef.current - currentY) > 18) triggerZoomOpen();
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            scale: 2.7,
            opacity: 0,
            transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={triggerZoomOpen}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FDF6F0] via-[#FCF8F2] to-[#F7ECE1] px-4 select-none"
        >
          {/* Soft Blush & Warm Gold Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(232,154,174,0.22)_0%,transparent_45%),radial-gradient(circle_at_85%_85%,rgba(232,154,174,0.22)_0%,transparent_45%),radial-gradient(circle_at_center,rgba(242,220,148,0.20)_0%,transparent_65%)]"
          />

          {/* Top-Left & Bottom-Right Soft Corner Floral Accents (100% Transparent) */}
          <svg
            viewBox="0 0 220 220"
            aria-hidden="true"
            className="pointer-events-none fixed -top-8 -left-8 h-44 w-44 sm:h-56 sm:w-56 opacity-75"
            fill="none"
          >
            <RoseCluster x={72} y={72} rotate={-20} scale={1.35} />
          </svg>

          <svg
            viewBox="0 0 220 220"
            aria-hidden="true"
            className="pointer-events-none fixed -right-8 -bottom-8 h-44 w-44 sm:h-56 sm:w-56 opacity-75"
            fill="none"
          >
            <RoseCluster x={148} y={148} rotate={160} scale={1.35} />
          </svg>

          {/* Personalized Guest Pill */}
          {guestName && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="relative z-10 mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/55 bg-[#FDF8F2]/90 px-4 py-1 shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
              <p className="font-serif-elegant text-base italic text-[#5E1128]">
                {copy.warmlyInviting} <span className="font-bold not-italic text-[#8B1E3F]">{guestName}</span>
              </p>
            </motion.div>
          )}

          {/* Center Circular Rose & Gold Wire Wreath */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="relative flex h-[360px] w-[360px] sm:h-[470px] sm:w-[470px] items-center justify-center"
          >
            <TransparentFloralWreath />

            {/* Inner Hindi Royal Typography Composition */}
            <div className="relative z-10 flex max-w-[240px] sm:max-w-[300px] flex-col items-center text-center">
              <RoyalGaneshVector />

              <MiniRoseDivider />

              {/* ॥ शुभ विवाह ॥ */}
              <p className={`mt-0.5 text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-[#B8891E] ${language === 'hi' ? 'font-hindi-royal text-lg sm:text-xl tracking-wider' : 'font-cinzel'}`}>
                {language === 'hi' ? `॥ ${copy.weddingInvitation} ॥` : copy.weddingInvitation}
              </p>

              <div className="mt-1.5 flex flex-col items-center leading-tight">
                <h1 className={`${language === 'hi' ? 'font-hindi-calligraphy' : 'font-royal'} text-3xl sm:text-4xl font-bold text-[#8B1E3F]`}>
                  {copy.brideName}
                </h1>
                <span className={`my-0.5 text-lg sm:text-xl text-[#C59B27] ${language === 'hi' ? 'font-hindi-royal tracking-widest' : 'font-cinzel text-xs sm:text-sm font-semibold uppercase tracking-[0.24em]'}`}>
                  {copy.unionWord}
                </span>
                <h1 className={`${language === 'hi' ? 'font-hindi-calligraphy' : 'font-royal'} text-3xl sm:text-4xl font-bold text-[#8B1E3F]`}>
                  {copy.groomName}
                </h1>
              </div>
            </div>
          </motion.div>

          {/* Pill Button ("Tap to open") */}
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 mt-1 flex flex-col items-center text-center"
          >
            <div className="rounded-full border border-[#C59B27]/70 bg-[#FDF8F2]/95 p-1 shadow-[0_6px_20px_rgba(139,30,63,0.10)]">
              <span className="block rounded-full border border-[#C59B27]/40 px-7 py-2 font-serif-elegant text-base sm:text-lg italic font-semibold text-[#8B1E3F]">
                {copy.tapToOpen}
              </span>
            </div>
            <ChevronDown className="mt-1 h-4 w-4 text-[#C59B27]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};