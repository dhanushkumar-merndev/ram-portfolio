import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  label,
  title,
  intro,
  className = "",
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal>
        <p className="eyebrow">{label}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.25rem,4.2vw,3.9rem)] font-light leading-[1.08] text-ivory">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl text-[16px] leading-[1.8] text-ivory/70">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
