import type { ReactNode } from "react";

/** Section label in the "01 / The designer" style. */
export default function Eyebrow({ n, children, className = "" }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      {n && <span>{n} / </span>}
      {children}
    </p>
  );
}
