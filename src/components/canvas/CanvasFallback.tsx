import React from 'react';
import { SectionId } from '../../types';

interface CanvasFallbackProps {
  currentSection: SectionId;
}

export const CanvasFallback: React.FC<CanvasFallbackProps> = ({ currentSection }) => {
  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden bg-[#030712] flex items-center justify-center opacity-80"
      aria-hidden="true"
    >
      {/* Subtle perspective isometric grid */}
      <svg
        className="w-full h-full opacity-35"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="gridGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00A3FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </linearGradient>
          <pattern id="campusGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1e293b" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Base Grid */}
        <rect width="100%" height="100%" fill="url(#campusGrid)" />

        {/* Central Isometric Campus Layout Blueprint */}
        <g transform="translate(720, 480) scale(1, 0.58) rotate(45)">
          {/* Main campus plaza boundary */}
          <rect
            x="-260"
            y="-260"
            width="520"
            height="520"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            className="animate-pulse"
          />

          {/* Core Hub */}
          <rect
            x="-90"
            y="-90"
            width="180"
            height="180"
            fill="#090e17"
            stroke="#38bdf8"
            strokeWidth="2"
          />

          {/* Academic Wings */}
          <rect x="-240" y="-80" width="110" height="160" fill="#0f172a" stroke="#1e293b" />
          <rect x="130" y="-80" width="110" height="160" fill="#0f172a" stroke="#1e293b" />
          <rect x="-80" y="-240" width="160" height="110" fill="#0f172a" stroke="#1e293b" />
          <rect x="-80" y="130" width="160" height="110" fill="#0f172a" stroke="#1e293b" />

          {/* Center concentric pulse ring */}
          <circle cx="0" cy="0" r="50" fill="none" stroke="#38bdf8" strokeWidth="1" />
          <circle cx="0" cy="0" r="100" fill="none" stroke="#0284c7" strokeWidth="0.8" opacity="0.6" />

          {/* Network Node Beacons */}
          <circle cx="-160" cy="-160" r="6" fill="#38bdf8" />
          <circle cx="160" cy="-160" r="6" fill="#38bdf8" />
          <circle cx="160" cy="160" r="6" fill="#38bdf8" />
          <circle cx="-160" cy="160" r="6" fill="#38bdf8" />
          <circle cx="0" cy="0" r="9" fill="#ffffff" />
        </g>
      </svg>

      {/* Atmospheric Radial Vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#030712]/60 to-[#030712]" />
    </div>
  );
};
