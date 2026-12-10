import { MARK, WORDMARK, TAGLINE } from "./logoPaths";

type SvgProps = { className?: string; title?: string };

/** The house + R monogram, traced from the studio's logo artwork. */
export function Mark({ className, title }: SvgProps) {
  return (
    <svg viewBox={MARK.viewBox} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} fill="currentColor">
      {title && <title>{title}</title>}
      {MARK.shapes.map((d, i) => (
        <path key={i} d={d} data-mark-shape={i} />
      ))}
    </svg>
  );
}

/** "INTERIO BY RAM" in the logo's own letterforms. */
export function Wordmark({ className }: SvgProps) {
  return (
    <svg viewBox={WORDMARK.viewBox} className={className} aria-hidden fill="currentColor">
      {WORDMARK.words.map((w, i) => (
        <path key={i} d={w.d} transform={`translate(${w.x} 0)`} fillRule="evenodd" data-word={i} />
      ))}
    </svg>
  );
}

/** "INTERIOR DESIGN STUDIO" in the logo's own letterforms. */
export function Tagline({ className }: SvgProps) {
  return (
    <svg viewBox={TAGLINE.viewBox} className={className} aria-hidden fill="currentColor">
      <path d={TAGLINE.d} fillRule="evenodd" />
    </svg>
  );
}

/** Compact lockup for the header and footer: mark beside the studio name. */
export function Lockup({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Mark className="h-9 w-auto text-gold" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] tracking-[0.01em] text-ivory">interio by ram</span>
        <span className="mt-1.5 text-[8.5px] font-semibold tracking-[0.28em] text-gold">INTERIOR DESIGN STUDIO</span>
      </span>
    </span>
  );
}
