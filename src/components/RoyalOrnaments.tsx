import React from 'react';

export const JaimalaMandala: React.FC<{ className?: string }> = ({ className = 'w-40 h-40' }) => (
  <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="royalGrad" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8B1E3F" />
        <stop offset="50%" stopColor="#B83358" />
        <stop offset="100%" stopColor="#C59B27" />
      </linearGradient>
    </defs>

    {/* Outer Scalloped Lotus Ring */}
    <circle cx="120" cy="120" r="108" stroke="url(#royalGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
    <circle cx="120" cy="120" r="98" stroke="#C59B27" strokeWidth="2" />
    <circle cx="120" cy="120" r="90" stroke="#8B1E3F" strokeWidth="1" strokeOpacity="0.45" />

    {/* Top Crown Medallion */}
    <circle cx="120" cy="22" r="16" fill="#FDF8F2" stroke="#8B1E3F" strokeWidth="2" />
    <circle cx="120" cy="22" r="8" fill="#C59B27" fillOpacity="0.3" stroke="#C59B27" strokeWidth="1.5" />

    {/* Decorative Petals around perimeter */}
    {Array.from({ length: 16 }).map((_, i) => {
      const angle = (i * 360) / 16;
      return (
        <g key={i} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 8 C124 14, 124 18, 120 22 C116 18, 116 14, 120 8 Z"
            fill="#C59B27"
            fillOpacity="0.7"
          />
        </g>
      );
    })}

    {/* Bride & Groom Stylized Jaimala Silhouette */}
    {/* Bride (Left) */}
    <circle cx="96" cy="96" r="9" fill="#8B1E3F" />
    <path d="M84 96 C84 84, 106 84, 106 98 L108 148 L78 148 Z" fill="#8B1E3F" fillOpacity="0.88" />
    <path d="M90 112 L75 156 L112 156 L102 112 Z" fill="#B83358" />

    {/* Groom (Right) */}
    <circle cx="144" cy="92" r="9" fill="#5E1128" />
    {/* Turban / Safa */}
    <path d="M135 89 C137 81, 151 81, 153 89 Z" fill="#C59B27" />
    <path d="M150 82 L155 75 L152 84 Z" fill="#8B1E3F" />
    {/* Sherwani */}
    <path d="M134 103 L154 103 L158 156 L130 156 Z" fill="#5E1128" />

    {/* Exchanging Varmala Garland */}
    <path
      d="M104 114 Q120 130 136 114"
      stroke="#C59B27"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M106 118 Q120 135 134 118"
      stroke="#8B1E3F"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Bottom Floral Garland */}
    <path
      d="M52 172 Q120 218 188 172"
      stroke="#8B1E3F"
      strokeWidth="2.5"
      fill="none"
    />
    <circle cx="120" cy="195" r="7" fill="#8B1E3F" />
    <circle cx="102" cy="191" r="5" fill="#C59B27" />
    <circle cx="138" cy="191" r="5" fill="#C59B27" />
  </svg>
);

export const GoldDivider: React.FC<{ className?: string }> = ({ className = 'my-6' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C59B27]" />
    <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#C59B27] shrink-0">
      <path
        fill="currentColor"
        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
      />
    </svg>
    <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C59B27]" />
  </div>
);