"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { principles, statement } from "@/lib/content";
import Reveal from "./ui/Reveal";

export default function Approach() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".ap-statement", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".ap-statement", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section id="approach" ref={root} className="relative overflow-hidden bg-emerald-900 py-28 md:py-44">
      <div className="container-x relative">
        <p className="eyebrow">Philosophy</p>
        <p className="ap-statement mt-10 max-w-6xl font-serif text-[clamp(2rem,4.2vw,4.25rem)] font-light leading-[1.15] text-ivory">
          “{statement}”
        </p>

        <div className="mt-20 grid gap-px bg-line md:mt-28 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12} className="bg-emerald-900 py-10 md:px-10 md:first:pl-0 md:last:pr-0">
              <p className="eyebrow">{p.kicker}</p>
              <h3 className="mt-5 font-serif text-[2rem] font-light text-ivory">{p.title}</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.8] text-ivory/70">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
