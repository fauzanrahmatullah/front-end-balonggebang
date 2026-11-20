import React from 'react';

interface Props {
  className?: string;
  size?: number;
}

export const VillageEmblem: React.FC<Props> = ({ className = '', size = 44 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 drop-shadow-md ${className}`}
      aria-label="Lambang Desa Balonggebang Nganjuk"
    >
      {/* Outer Glow Shield */}
      <path
        d="M50 4L88 18V55C88 82 50 104 50 104C50 104 12 82 12 55V18L50 4Z"
        fill="#0284C7"
        stroke="#FACC15"
        strokeWidth="3.5"
      />
      
      {/* Inner Shield Gradient */}
      <path
        d="M50 9L83 21V53C83 77 50 97 50 97C50 97 17 77 17 53V21L50 9Z"
        fill="#0369A1"
      />

      {/* Mountain Silhouettes (Gunung Wilis) */}
      <path
        d="M20 62L42 38L62 62H20Z"
        fill="#065F46"
      />
      <path
        d="M38 62L58 32L80 62H38Z"
        fill="#047857"
      />

      {/* Golden Star at Apex */}
      <polygon
        points="50,15 53,23 62,23 55,28 58,36 50,31 42,36 45,28 38,23 47,23"
        fill="#FDE047"
        stroke="#CA8A04"
        strokeWidth="0.8"
      />

      {/* Wreath: Padi & Kapas (Rice & Cotton) */}
      <path
        d="M26 32 C22 45 22 62 30 74 C34 79 40 82 50 84 C60 82 66 79 70 74 C78 62 78 45 74 32"
        stroke="#FACC15"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 4"
      />

      {/* River Waves (Brantas & Kertosono Valley) */}
      <path
        d="M25 72C33 68 41 76 50 72C59 68 67 76 75 72"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M28 78C35 75 42 81 50 78C58 75 65 81 72 78"
        stroke="#93C5FD"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Ribbon Base */}
      <path
        d="M24 88C35 91 65 91 76 88L72 95C60 98 40 98 28 95L24 88Z"
        fill="#FEF08A"
        stroke="#CA8A04"
        strokeWidth="1"
      />
    </svg>
  );
};
