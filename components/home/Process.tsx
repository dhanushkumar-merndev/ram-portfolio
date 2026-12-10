"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { steps } from "@/lib/site";
import Eyebrow from "../ui/Eyebrow";
import SplitHeading from "../ui/SplitHeading";
import Reveal from "../ui/Reveal";

/**
 * "06 / The process": four steps on a timeline. Each step has a marker, and a connector
 * runs from one marker to the next (vertical on mobile, horizontal from md up), so the
 * line starts and ends exactly on a marker. Scrolling fills the connectors in gold and
 * lights each step as the line reaches it.
 */
export default function Process({ n = "06" }: { n?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".pr-step");
      const fills = gsap.utils.toArray<HTMLElement>(".pr-fill");
      const segments = Math.max(fills.length, 1);
      const light = (p: number) => items.forEach((li, i) => li.classList.toggle("is-on", p > 0 && p >= i / segments - 0.001));

      const mm = gsap.matchMedia();
      mm.add(
        { desktop: "(min-width: 768px)", motion: "(prefers-reduced-motion: no-preference)" },
        (ctx) => {
          const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };
          if (!motion) {
            gsap.set(fills, { scaleX: 1, scaleY: 1 });
            light(1);
            return;
          }
          const axis = desktop ? "scaleX" : "scaleY";
          gsap.set(fills, { scaleX: desktop ? 0 : 1, scaleY: desktop ? 1 : 0 });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ".pr-steps",
              start: desktop ? "top 75%" : "top 65%",
              end: desktop ? "top 30%" : "bottom 60%",
              scrub: 0.6,
              onUpdate: (self) => light(self.progress),
            },
          });
          fills.forEach((f) => tl.to(f, { [axis]: 1, ease: "none", duration: 1 }));

          items.forEach((li) =>
            gsap.from(li.querySelectorAll(".pr-anim"), {
              y: 30,
              autoAlpha: 0,
              stagger: 0.08,
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: { trigger: li, start: "top 85%", once: true },
            }),
          );
          return () => light(0);
        },
      );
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

        <ol className="pr-steps mt-16 grid gap-12 md:mt-24 md:grid-cols-4 md:gap-8">
          {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={s.title} className="pr-step group relative grid grid-cols-[13px_1fr] gap-x-6 md:block md:pt-12">
                {/* connector to the next marker: track plus scroll-driven gold fill */}
                {!last && (
                  <span
                    aria-hidden
                    className="absolute left-[6px] top-[13px] h-[calc(100%+3rem-13px)] w-px bg-line/70 md:left-[13px] md:top-[6px] md:h-px md:w-[calc(100%+2rem-13px)]"
                  >
                    <span className="pr-fill absolute inset-0 origin-top bg-gold md:origin-left" />
                  </span>
                )}

                {/* marker */}
                <span
                  aria-hidden
                  className="relative z-10 flex h-[13px] w-[13px] items-center justify-center rounded-full border border-line bg-coal transition-[border-color,box-shadow] duration-500 group-[.is-on]:border-gold group-[.is-on]:shadow-[0_0_0_5px_rgb(185_164_123/0.12)] md:absolute md:left-0 md:top-0"
                >
                  <span className="h-[5px] w-[5px] scale-0 rounded-full bg-gold transition-transform duration-500 ease-luxe group-[.is-on]:scale-100" />
                </span>

                <div className="-mt-[2px] md:mt-0">
                  <p className="pr-anim text-[11px] font-semibold tracking-[0.2em] text-muted transition-colors duration-500 group-[.is-on]:text-gold">
                    0{i + 1} /
                  </p>
                  <h3 className="pr-anim mt-4 font-serif text-[2.2rem] leading-none text-ivory/60 transition-colors duration-500 group-[.is-on]:text-ivory">
                    {s.title}
                  </h3>
                  <p className="pr-anim mt-4 max-w-[260px] text-[14px] leading-[1.75] text-muted">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
