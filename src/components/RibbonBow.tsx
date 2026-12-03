import React from 'react';

interface RibbonBowProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RibbonBow: React.FC<RibbonBowProps> = ({ size = 'md', className = '' }) => {
  const dimensions =
    size === 'sm'
      ? 'w-7 h-6'
      : size === 'lg'
        ? 'w-12 h-10 md:w-14 md:h-11'
        : 'w-9 h-7';

  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${dimensions} ${className}`}
      aria-hidden="true"
    >
      {/* Left ribbon tail */}
      <path
        d="M29 27C23 33 17 40 13 48C16.5 46.8 19.5 46.5 22 48.5C24.5 41 27.5 34 31 28.5"
        fill="#D96B93"
        stroke="#9E2B57"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right ribbon tail */}
      <path
        d="M35 27C41 33 47 40 51 48C47.5 46.8 44.5 46.5 42 48.5C39.5 41 36.5 34 33 28.5"
        fill="#D96B93"
        stroke="#9E2B57"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left loop */}
      <path
        d="M28.5 22.5C21 11 8 7.5 5.5 16.5C3.5 24 13 31 28.5 26"
        fill="#F4A8C3"
        stroke="#9E2B57"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner crease left */}
      <path
        d="M26 23.5C19 18.5 14 18 11.5 19.5"
        stroke="#9E2B57"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Right loop */}
      <path
        d="M35.5 22.5C43 11 56 7.5 58.5 16.5C60.5 24 51 31 35.5 26"
        fill="#F4A8C3"
        stroke="#9E2B57"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner crease right */}
      <path
        d="M38 23.5C45 18.5 50 18 52.5 19.5"
        stroke="#9E2B57"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Center knot */}
      <rect
        x="27"
        y="19"
        width="10"
        height="10"
        rx="4"
        fill="#E57CA3"
        stroke="#9E2B57"
        strokeWidth="1.75"
      />
      {/* Soft satin highlight on knot */}
      <path
        d="M30 22.5H34"
        stroke="#FCE7EF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
};
