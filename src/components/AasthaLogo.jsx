import React, { useId } from 'react';

/**
 * Bespoke Aastha Salon Architectural Emblem
 * Inspired by Shangrila Arcade's arched black-framed doorway, deep emerald sanctuary walls,
 * antique champagne gold filigree, and a refined crimson-rose jewel pivot dot.
 */
export default function AasthaLogo({ className = 'w-10 h-10', glow = true }) {
  const uid = useId().replace(/:/g, '');
  const goldId = `aasthaGold-${uid}`;
  const bgId = `aasthaBg-${uid}`;
  const glowId = `aasthaGlow-${uid}`;

  return (
    <div className={`relative inline-flex items-center justify-center ${className} select-none`}>
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8DC" />
            <stop offset="30%" stopColor="#F4E295" />
            <stop offset="60%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7B20" />
          </linearGradient>

          <radialGradient id={bgId} cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#123a33" />
            <stop offset="55%" stopColor="#0a1614" />
            <stop offset="100%" stopColor="#050707" />
          </radialGradient>

          <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#D4AF37" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* Outer Sanctuary Disc */}
        <circle
          cx="120"
          cy="120"
          r="112"
          fill={`url(#${bgId})`}
          stroke={`url(#${goldId})`}
          strokeWidth="3.5"
          filter={glow ? `url(#${glowId})` : undefined}
        />

        {/* Delicate Hairline Inner Ring */}
        <circle
          cx="120"
          cy="120"
          r="102"
          stroke="rgba(244, 226, 149, 0.25)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Signature Archway Portal */}
        <path
          d="M 68 176 L 68 106 C 68 68, 94 46, 120 40 C 146 46, 172 68, 172 106 L 172 176 Z"
          stroke={`url(#${goldId})`}
          strokeWidth="2.5"
          fill="rgba(15, 58, 52, 0.28)"
        />

        {/* Sculpted 'A' Monogram & Crossed Shear Geometry */}
        <path
          d="M 88 164 L 120 68 L 152 164"
          stroke={`url(#${goldId})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner Crescent Shear Blade Sweep */}
        <path
          d="M 96 134 C 110 120, 130 120, 144 134"
          stroke={`url(#${goldId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Subtle Botanical Twin Leaves flanking apex */}
        <path
          d="M 120 40 C 114 48, 114 55, 120 60 C 126 55, 126 48, 120 40 Z"
          fill={`url(#${goldId})`}
        />
        {/* Crimson-Rose Signet Jewel Pivot (nodding to Aastha's storefront mark) */}
        <circle cx="120" cy="126" r="6" fill="#C95B6B" stroke="#F4E295" strokeWidth="2" />

        {/* Ground Architectural Baseline */}
        <line
          x1="56"
          y1="176"
          x2="184"
          y2="176"
          stroke={`url(#${goldId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
