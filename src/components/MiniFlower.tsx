import React from 'react';

interface MiniFlowerProps {
  size?: 'sm' | 'md';
  className?: string;
}

export const MiniFlower: React.FC<MiniFlowerProps> = ({
  size = 'md',
  className = '',
}) => {
  const dimensions = size === 'sm' ? 'w-7 h-7' : 'w-10 h-10';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${dimensions} ${className}`}
      aria-hidden="true"
    >
      {/* 5 white petals with subtle rose stroke for contrast on light pink */}
      <circle
        cx="24"
        cy="13"
        r="7.2"
        fill="#FFFFFF"
        stroke="#DFB3C4"
        strokeWidth="1.25"
      />
      <circle
        cx="34.5"
        cy="20.6"
        r="7.2"
        fill="#FFFFFF"
        stroke="#DFB3C4"
        strokeWidth="1.25"
      />
      <circle
        cx="30.5"
        cy="33"
        r="7.2"
        fill="#FFFFFF"
        stroke="#DFB3C4"
        strokeWidth="1.25"
      />
      <circle
        cx="17.5"
        cy="33"
        r="7.2"
        fill="#FFFFFF"
        stroke="#DFB3C4"
        strokeWidth="1.25"
      />
      <circle
        cx="13.5"
        cy="20.6"
        r="7.2"
        fill="#FFFFFF"
        stroke="#DFB3C4"
        strokeWidth="1.25"
      />

      {/* Inner white blend to smooth petal joins */}
      <circle cx="24" cy="24" r="7.8" fill="#FFFFFF" />

      {/* Pink center dot */}
      <circle cx="24" cy="24" r="5" fill="#E36894" />
    </svg>
  );
};
