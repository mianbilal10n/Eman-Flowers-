import React, { useState } from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6F4EF] via-[#FAF8F3] to-[#EFECE3] text-[#0A0A0A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#B8963E]"
        >
          <path
            d="M18 5C20 10 24 14 29 16C24 18 20 22 18 27C16 22 12 18 7 16C12 14 16 10 18 5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-display text-lg tracking-wide text-[#0A0A0A]">
          {fallbackTitle || BUSINESS_CONFIG.businessName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
