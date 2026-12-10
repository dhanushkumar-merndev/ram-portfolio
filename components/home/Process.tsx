"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { steps } from "@/lib/site";
import Eyebrow from "../ui/Eyebrow";
import SplitHeading from "../ui/SplitHeading";
import Reveal from "../ui/Reveal";

/** "06 / The process": four steps strung along a gold line that draws with scroll. */
export default function Process({ n = "06" }: { n?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pr-line",
          { scaleX: 0, scaleY: 0 },
          { scaleX: 1, scaleY: 1, ease: "none", scrollTrigger: { trigger: ".pr-steps", start: "top 75%", end: "bottom 55%", scrub: true } },
        );
        gsap.utils.toArray<HTMLElement>(".pr-step").forEach((step) => {
          gsap.from(step.querySelectorAll(".pr-anim"), { y: 36, autoAlpha: 0, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: step, start: "top 82%", once: true } });
          gsap.from(step.querySelector(".pr-dot"), { scale: 0, duration: 0.8, ease: "back.out(3)", scrollTrigger: { trigger: step, start: "top 78%", once: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="py-24 md:py-36" aria-labelledby="process-title">
      <div className="container-x">
        <Eyebrow n={n}>The process</Eyebrow>
        <SplitHeading id="process-title" className="display mt-6 text-[clamp(2.75rem,6vw,5.5rem)] text-ivory">
          <span className="block">{"From idea "}</span>
          <span className="block">to interior.</span>
        </SplitHeading>
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-[470px] text-[15px] leading-[1.8] text-muted">
            A clear, collaborative path from understanding your space to developing the details that bring it together.
          </p>
        </Reveal>

        <ol className="pr-steps relative mt-16 grid gap-12 pl-8 md:mt-24 md:grid-cols-4 md:gap-8 md:pl-0">
          <span className="absolute left-0 top-0 h-full w-px bg-line/70 md:h-px md:w-full" aria-hidden />
          <span className="pr-line absolute left-0 top-0 h-full w-px origin-top bg-gold md:h-px md:w-full md:origin-left" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} className="pr-step relative md:pt-10">
              <span className="pr-dot absolute -left-8 top-1 h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-gold md:-top-[3px] md:left-0 md:translate-x-0" aria-hidden />
              <p className="pr-anim text-[11px] font-semibold tracking-[0.2em] text-muted">0{i + 1} /</p>
              <h3 className="pr-anim mt-4 font-serif text-[2.2rem] text-ivory">{s.title}</h3>
              <p className="pr-anim mt-3 max-w-[250px] text-[14px] leading-[1.75] text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
