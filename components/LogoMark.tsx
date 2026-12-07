import { useId } from "react";

/** Vector redraw of the interio_by_ram house-and-R monogram. */
export default function LogoMark({
  className,
  strokeWidth = 16,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="-12 -14 494 392"
      fill="none"
      className={className}
      aria-hidden
      data-logo-mark
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6cb94" />
          <stop offset="0.45" stopColor="#c9a66b" />
          <stop offset="0.7" stopColor="#f0d9a8" />
          <stop offset="1" stopColor="#9c7a45" />
        </linearGradient>
      </defs>
      <g stroke={`url(#g${id})`} strokeWidth={strokeWidth} strokeLinejoin="miter" strokeLinecap="butt">
        {/* R: top bar + bowl */}
        <path data-draw d="M152 0 H318 A104 104 0 0 1 356 205" />
        {/* house: wall, roof, R leg */}
        <path data-draw d="M10 362 V196 L155 106 L322 210 L462 362" />
        {/* inner wall */}
        <path data-draw d="M238 362 V218" />
      </g>
      {/* window */}
      <g fill={`url(#g${id})`} data-window>
        <rect x="104" y="212" width="31" height="31" />
        <rect x="143" y="212" width="31" height="31" />
        <rect x="104" y="251" width="31" height="31" />
        <rect x="143" y="251" width="31" height="31" />
      </g>
    </svg>
  );
}
