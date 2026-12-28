interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="8"
        fill="#101014"
        stroke="rgba(244,240,232,0.16)"
        strokeWidth="1"
      />
      {/* Corner registration ticks */}
      <path d="M5 9V5H9" stroke="rgba(216,155,91,0.55)" strokeWidth="1" />
      <path d="M35 31V35H31" stroke="rgba(216,155,91,0.55)" strokeWidth="1" />
      {/* Geometric M */}
      <path
        d="M9.5 27.5V12.5L16.5 20L23.5 12.5V27.5"
        stroke="#F4F0E8"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Geometric C in copper */}
      <path
        d="M31.5 14.5C29.8 13.1 27.2 13.3 25.9 15.3C24.7 17.2 24.7 22.8 25.9 24.7C27.2 26.7 29.8 26.9 31.5 25.5"
        stroke="#D89B5B"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}
