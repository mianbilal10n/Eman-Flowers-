import React from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

interface EmanFlowersLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const EmanFlowersLogo: React.FC<EmanFlowersLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const isLightOnDark = variant === 'light';
  const textColor = isLightOnDark ? 'text-[#FAF8F3]' : 'text-[#0A0A0A]';
  const subColor = isLightOnDark ? 'text-[#D4B45C]' : 'text-[#6B6B6B]';

  const emblemDimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const wordmarkSize =
    size === 'sm'
      ? 'text-lg tracking-[0.18em]'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl tracking-[0.22em]'
        : 'text-xl tracking-[0.2em]';

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {/* Delicate floral line-art emblem surrounding EF monogram */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${emblemDimensions} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer fine botanical wreath */}
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke="#B8963E"
          strokeWidth="0.9"
          strokeDasharray="2 2.5"
        />
        <circle cx="32" cy="32" r="23.5" stroke="#B8963E" strokeWidth="1.1" />
        {/* Top floral blossom & leaves */}
        <path
          d="M32 4.5C33.6 7.4 35.8 9.2 38.5 9.8C35.8 10.6 33.6 12.2 32 14.8C30.4 12.2 28.2 10.6 25.5 9.8C28.2 9.2 30.4 7.4 32 4.5Z"
          fill="#FAF8F3"
          stroke="#B8963E"
          strokeWidth="1.1"
        />
        {/* Left & Right subtle botanical stems */}
        <path
          d="M9.5 22C7.5 26 7 31 8 36C6.5 34.5 5.2 32.5 5 29.8"
          stroke="#B8963E"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M54.5 22C56.5 26 57 31 56 36C57.5 34.5 58.8 32.5 59 29.8"
          stroke="#B8963E"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Bottom floral sprig */}
        <path
          d="M27 56.5C29 55 30.8 55 32 56.5C33.2 55 35 55 37 56.5"
          stroke="#B8963E"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* EF Monogram */}
        <text
          x="32"
          y="38.5"
          textAnchor="middle"
          fill={isLightOnDark ? '#D4B45C' : '#B8963E'}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '21px',
            fontWeight: 600,
            letterSpacing: '0.04em',
          }}
        >
          EF
        </text>
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-display font-medium uppercase whitespace-nowrap leading-none ${wordmarkSize} ${textColor}`}
        >
          {BUSINESS_CONFIG.businessName}
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[10px] tracking-[0.26em] uppercase whitespace-nowrap ${subColor}`}
          >
            {BUSINESS_CONFIG.taglineEn}
          </span>
        )}
      </div>
    </div>
  );
};
