"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, SplitText, onIntroDone } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Play on load (after the intro) instead of on scroll. */
  immediate?: boolean;
  delay?: number;
  id?: string;
};

/** Heading whose lines rise out of a mask as it enters the viewport. */
export default function SplitHeading({ as: Tag = "h2", children, className = "", immediate = false, delay = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line-inner", autoSplit: true });
        gsap.set(el, { visibility: "visible" });
        const anim = gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.25,
          stagger: 0.09,
          ease: "expo.out",
          delay,
          paused: true,
        });
        if (immediate) {
          const play = contextSafe!(() => anim.play());
          return onIntroDone(play);
        }
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } }).add(() => anim.play());
      });
      mm.add("(prefers-reduced-motion: reduce)", () => gsap.set(el, { visibility: "visible" }));
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={`[.js_&]:invisible ${className}`}>
      {children}
    </Tag>
  );
}
