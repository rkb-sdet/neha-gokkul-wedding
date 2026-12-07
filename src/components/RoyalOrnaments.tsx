import { motion } from 'framer-motion';

/** Top Hanging Marigold & Temple Bell Toran */
export const HangingToran = () => (
  <div className="pointer-events-none relative mx-auto flex max-w-4xl justify-between px-4 sm:px-10 -mb-6 z-30">
    {[0, 1, 2, 3, 4].map((idx) => {
      const isCenter = idx === 2;
      const isMid = idx === 1 || idx === 3;
      const height = isCenter ? 84 : isMid ? 64 : 48;

      return (
        <motion.div
          key={idx}
          animate={{ rotate: idx % 2 === 0 ? [-2.5, 2.5, -2.5] : [2.5, -2.5, 2.5] }}
          transition={{ duration: 4 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
          className="flex flex-col items-center"
        >
          <svg width="36" height={height} viewBox={`0 0 36 ${height}`} fill="none">
            {/* Gold Thread */}
            <line x1="18" y1="0" x2="18" y2={height - 22} stroke="#C59B27" strokeWidth="1.5" />
            {/* Marigold Flower Beads */}
            <circle cx="18" cy={height * 0.28} r="5" fill="#E08E26" />
            <circle cx="18" cy={height * 0.28} r="2.2" fill="#8B1E3F" />
            {height > 55 && (
              <>
                <circle cx="18" cy={height * 0.52} r="6" fill="#D95377" />
                <circle cx="18" cy={height * 0.52} r="2.5" fill="#F2DC94" />
              </>
            )}
            {/* Brass Temple Bell */}
            <path
              d={`M11 ${height - 14} C11 ${height - 22}, 25 ${height - 22}, 25 ${height - 14} L28 ${height - 7} L8 ${height - 7} Z`}
              fill="url(#bellGold)"
            />
            <circle cx="18" cy={height - 5} r="2.5" fill="#8B1E3F" />
            <defs>
              <linearGradient id="bellGold" x1="8" y1={height - 22} x2="28" y2={height - 6} gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F2DC94" />
                <stop offset="50%" stopColor="#C59B27" />
                <stop offset="100%" stopColor="#8C6510" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      );
    })}
  </div>
);

/** Corner Rose & Botanical Bouquet */
export const FloralCorner = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const transforms: Record<typeof position, string> = {
    tl: 'top-2 left-2 rotate-0',
    tr: 'top-2 right-2 scale-x-[-1]',
    bl: 'bottom-2 left-2 scale-y-[-1]',
    br: 'bottom-2 right-2 scale-[-1]',
  };

  return (
    <svg
      viewBox="0 0 120 120"
      className={`pointer-events-none absolute h-20 w-20 sm:h-28 sm:w-28 opacity-85 ${transforms[position]}`}
      fill="none"
    >
      {/* Botanical Sage Leaves */}
      <path d="M14 92 C6 70, 14 44, 34 32 C26 54, 22 74, 14 92 Z" fill="#2D5A27" fillOpacity="0.45" />
      <path d="M92 14 C70 6, 44 14, 32 34 C54 26, 74 22, 92 14 Z" fill="#2D5A27" fillOpacity="0.45" />
      <path d="M24 68 C22 48, 36 34, 54 30 C44 46, 36 58, 24 68 Z" fill="#3E7A36" fillOpacity="0.55" />
      <path d="M68 24 C48 22, 34 36, 30 54 C46 44, 58 36, 68 24 Z" fill="#3E7A36" fillOpacity="0.55" />

      {/* Gold Filigree Vine */}
      <path d="M10 105 Q14 25 105 10" stroke="#C59B27" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Main Crimson Rose */}
      <circle cx="32" cy="32" r="18" fill="#8B1E3F" fillOpacity="0.85" />
      <circle cx="32" cy="32" r="13" fill="#B83358" />
      <path d="M24 32 C24 24, 40 24, 40 32 C40 39, 26 39, 26 32" stroke="#F2DC94" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="4" fill="#F2DC94" />

      {/* Secondary Marigold & Blush Buds */}
      <circle cx="62" cy="20" r="9" fill="#E08E26" fillOpacity="0.85" />
      <circle cx="62" cy="20" r="4" fill="#FDF8F2" />
      <circle cx="20" cy="62" r="9" fill="#D95377" fillOpacity="0.85" />
      <circle cx="20" cy="62" r="4" fill="#F2DC94" />
    </svg>
  );
};

/** Detailed Rotating Mandala + Bride & Groom Varmala Emblem */
export const JaimalaMandala = ({ className = 'w-44 h-44' }: { className?: string }) => (
  <div className={`relative mx-auto flex items-center justify-center ${className}`}>
    {/* Slowly Rotating Outer Mandala Halo */}
    <motion.svg
      animate={{ rotate: 360 }}
      transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      viewBox="0 0 240 240"
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      <circle cx="120" cy="120" r="112" stroke="#C59B27" strokeWidth="1.2" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="102" stroke="#8B1E3F" strokeWidth="1.5" strokeOpacity="0.4" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        return (
          <g key={i} transform={`rotate(${angle} 120 120)`}>
            <path
              d="M120 4 C124 12, 124 16, 120 20 C116 16, 116 12, 120 4 Z"
              fill={i % 2 === 0 ? '#C59B27' : '#8B1E3F'}
              fillOpacity="0.75"
            />
          </g>
        );
      })}
    </motion.svg>

    {/* Stationary Inner Arch & Couple Illustration */}
    <svg viewBox="0 0 240 240" className="relative z-10 h-full w-full" fill="none">
      <circle cx="120" cy="120" r="88" fill="#FDF8F2" stroke="#C59B27" strokeWidth="2.5" />
      <circle cx="120" cy="120" r="81" stroke="#8B1E3F" strokeWidth="1" strokeOpacity="0.35" />

      {/* Palace Arch Silhouette inside circle */}
      <path
        d="M64 164 L64 106 Q64 66 120 54 Q176 66 176 106 L176 164"
        stroke="#C59B27"
        strokeWidth="1.5"
        fill="#F7EFE4"
        fillOpacity="0.65"
      />

      {/* Bride (Left) */}
      <circle cx="96" cy="98" r="9.5" fill="#8B1E3F" />
      <path d="M82 98 C82 83, 108 83, 108 100 L111 154 L76 154 Z" fill="#8B1E3F" />
      <path d="M88 114 L73 162 L114 162 L103 114 Z" fill="#B83358" />
      <path d="M86 90 Q96 82 106 90" stroke="#F2DC94" strokeWidth="2" />

      {/* Groom (Right) */}
      <circle cx="144" cy="94" r="9.5" fill="#5E1128" />
      <path d="M134 90 C137 81, 151 81, 154 90 Z" fill="#C59B27" />
      <path d="M150 83 L156 74 L152 85 Z" fill="#8B1E3F" />
      <path d="M133 105 L155 105 L159 162 L129 162 Z" fill="#5E1128" />
      <line x1="144" y1="105" x2="144" y2="155" stroke="#F2DC94" strokeWidth="1.5" />

      {/* Varmala Garlands */}
      <path d="M104 115 Q120 133 136 115" stroke="#C59B27" strokeWidth="4" strokeLinecap="round" />
      <path d="M106 119 Q120 138 134 119" stroke="#8B1E3F" strokeWidth="2.2" strokeLinecap="round" />

      {/* Bottom Lotus & Rose Cluster */}
      <circle cx="120" cy="186" r="9" fill="#8B1E3F" />
      <circle cx="120" cy="186" r="4" fill="#F2DC94" />
      <circle cx="101" cy="182" r="6.5" fill="#D95377" />
      <circle cx="139" cy="182" r="6.5" fill="#D95377" />
    </svg>
  </div>
);

/** Illustrated Ceremony Badge for Event Cards */
export const CeremonyIllustration = ({ eventId }: { eventId: string }) => {
  switch (eventId) {
    case 'ganesh-pujan':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <circle cx="24" cy="24" r="22" fill="#8B1E3F" fillOpacity="0.1" stroke="#C59B27" strokeWidth="1.2" />
          {/* Sacred Diya & Tilak */}
          <path d="M14 28 C14 34, 34 34, 34 28 Z" fill="#8B1E3F" />
          <path d="M24 12 C28 18, 28 23, 24 26 C20 23, 20 18, 24 12 Z" fill="#E08E26" />
          <circle cx="24" cy="21" r="2.2" fill="#F2DC94" />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <circle cx="24" cy="24" r="22" fill="#E08E26" fillOpacity="0.14" stroke="#E08E26" strokeWidth="1.2" />
          {/* Marigold & Haldi Bowl */}
          <circle cx="24" cy="18" r="7" fill="#E08E26" />
          <circle cx="24" cy="18" r="3" fill="#8B1E3F" />
          <path d="M13 27 C14 34, 34 34, 35 27 Z" fill="#C59B27" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <circle cx="24" cy="24" r="22" fill="#8B1E3F" fillOpacity="0.1" stroke="#C59B27" strokeWidth="1.2" />
          {/* Dholak & Music Note */}
          <ellipse cx="24" cy="25" rx="11" ry="6" fill="#8B1E3F" />
          <path d="M16 20 L20 30 M24 19 L24 31 M32 20 L28 30" stroke="#F2DC94" strokeWidth="1.4" />
          <path d="M29 14 V9 L34 8 V13" stroke="#C59B27" strokeWidth="1.6" />
        </svg>
      );
    case 'mehendi':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <circle cx="24" cy="24" r="22" fill="#2D5A27" fillOpacity="0.12" stroke="#2D5A27" strokeWidth="1.2" />
          {/* Henna Lotus Motif */}
          <path d="M24 12 C28 19, 28 26, 24 32 C20 26, 20 19, 24 12 Z" fill="#2D5A27" />
          <path d="M15 19 C20 21, 22 26, 22 32 C17 30, 14 25, 15 19 Z" fill="#3E7A36" />
          <path d="M33 19 C28 21, 26 26, 26 32 C31 30, 34 25, 33 19 Z" fill="#3E7A36" />
        </svg>
      );
    case 'shubh-vivah':
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <circle cx="24" cy="24" r="22" fill="#8B1E3F" fillOpacity="0.12" stroke="#C59B27" strokeWidth="1.5" />
          {/* Sacred Agni / Mandap Flame */}
          <path d="M24 10 C30 18, 30 25, 24 30 C18 25, 18 18, 24 10 Z" fill="#D95377" />
          <path d="M24 16 C27 20, 27 25, 24 28 C21 25, 21 20, 24 16 Z" fill="#F2DC94" />
          <rect x="14" y="30" width="20" height="4" rx="1" fill="#8B1E3F" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
          <circle cx="24" cy="24" r="22" fill="#C59B27" fillOpacity="0.14" stroke="#C59B27" strokeWidth="1.2" />
          {/* Royal Lotus */}
          <path d="M24 13 C28 20, 28 27, 24 33 C20 27, 20 20, 24 13 Z" fill="#8B1E3F" />
          <path d="M14 21 C19 22, 22 27, 22 33 C16 31, 13 26, 14 21 Z" fill="#B83358" />
          <path d="M34 21 C29 22, 26 27, 26 33 C32 31, 35 26, 34 21 Z" fill="#B83358" />
        </svg>
      );
  }
};

export const GoldDivider = ({ className = 'my-6' }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C59B27]" />
    <svg width="26" height="26" viewBox="0 0 24 24" className="text-[#C59B27] shrink-0">
      <path
        fill="currentColor"
        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
      />
    </svg>
    <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C59B27]" />
  </div>
);