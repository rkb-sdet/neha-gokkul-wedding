import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { JaimalaMandala } from './RoyalOrnaments';
import { WEDDING_DATA } from '../data/weddingData';

interface EnvelopeCoverProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const EnvelopeCover: React.FC<EnvelopeCoverProps> = ({ isOpen, onOpen }) => {
  // Supports personalized WhatsApp URLs like: ?to=Sharma+Family
  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('to')?.trim() || '';
  }, []);

  const handleSealClick = () => {
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8B1E3F', '#C59B27', '#F2DC94', '#D95377'],
    });
    onOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#FDF8F2]"
        >
          {/* Left & Right Curtain Panels */}
          <motion.div
            exit={{ x: '-100%', transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#F9EFE3] border-r border-[#C59B27]/40 shadow-inner"
          />
          <motion.div
            exit={{ x: '100%', transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#F9EFE3] border-l border-[#C59B27]/40 shadow-inner"
          />

          {/* Center Invitation Card Frame */}
          <motion.div
            exit={{ scale: 0.92, opacity: 0, transition: { duration: 0.5 } }}
            className="relative z-10 mx-4 w-full max-w-md rounded-3xl border-2 border-[#C59B27]/60 bg-[#FDF8F2]/95 p-6 sm:p-8 text-center shadow-[0_20px_60px_rgba(94,17,40,0.18)]"
          >
            <div className="rounded-2xl border border-[#8B1E3F]/25 p-5 sm:p-6">
              <p className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#8B1E3F]">
                {WEDDING_DATA.invocation}
              </p>

              <JaimalaMandala className="mx-auto my-4 h-32 w-32 sm:h-36 sm:w-36" />

              {guestName && (
                <div className="mb-3 rounded-full border border-[#C59B27]/40 bg-[#F7EFE4] px-4 py-1.5">
                  <p className="font-serif-elegant text-base italic text-[#5E1128]">
                    Warmly Inviting <span className="font-bold not-italic text-[#8B1E3F]">{guestName}</span>
                  </p>
                </div>
              )}

              <p className="font-cinzel text-[11px] uppercase tracking-[0.25em] text-[#7A5638]">
                Royal Wedding Invitation
              </p>

              <h1 className="font-royal mt-2 text-3xl sm:text-4xl font-bold text-[#8B1E3F]">
                {WEDDING_DATA.couple.bride.firstName}{' '}
                <span className="font-serif-elegant italic font-normal text-[#C59B27]">&amp;</span>{' '}
                {WEDDING_DATA.couple.groom.firstName}
              </h1>

              <p className="font-serif-elegant mt-1 text-lg text-[#5E1128]">
                16th – 21st January 2027
              </p>

              {/* Interactive Wax Seal Button */}
              <div className="mt-7 flex flex-col items-center">
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSealClick}
                  className="group relative flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-[#E8CF82] bg-gradient-to-br from-[#9E2247] via-[#7A1735] to-[#4F0C20] text-[#FDF8F2] shadow-[0_10px_28px_rgba(139,30,63,0.45)] transition-shadow hover:shadow-[0_14px_34px_rgba(197,155,39,0.5)]"
                >
                  <span className="absolute inset-1.5 rounded-full border border-dashed border-[#E8CF82]/60" />
                  <span className="font-royal text-lg font-bold tracking-wider text-[#F2DC94]">
                    N &amp; G
                  </span>
                  <span className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-[#FDF8F2]/90">
                    Tap to Open
                  </span>
                </motion.button>
                <p className="mt-3 text-xs tracking-wide text-[#7A5638]">
                  Tap the royal seal to unfold the invitation
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};