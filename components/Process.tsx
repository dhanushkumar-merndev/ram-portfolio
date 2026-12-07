"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { process } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pr-line",
          { scaleX: 0, scaleY: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".pr-steps", start: "top 75%", end: "bottom 60%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>(".pr-step").forEach((step) => {
          gsap.from(step.querySelectorAll(".pr-anim"), {
            y: 40,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 1.2,
            scrollTrigger: { trigger: step, start: "top 82%" },
          });
          gsap.from(step.querySelector(".pr-dot"), {
            scale: 0,
            duration: 0.8,
            ease: "back.out(3)",
            scrollTrigger: { trigger: step, start: "top 78%" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          label="Process"
          title="From first visit to handover."
          intro="A clear, collaborative path — so you always know what has been decided, what comes next, and why."
        />

        <div className="pr-steps relative mt-20 grid gap-14 pl-8 md:mt-28 md:grid-cols-4 md:gap-8 md:pl-0">
          {/* track */}
          <span className="absolute left-0 top-0 h-full w-px bg-line md:h-px md:w-full" />
          <span className="pr-line absolute left-0 top-0 h-full w-px origin-top bg-gold-gradient md:h-px md:w-full md:origin-left" />
          {process.map((s, i) => (
            <div key={s.title} className="pr-step relative md:pt-12">
              <span className="pr-dot absolute -left-8 top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gold ring-4 ring-emerald-950 md:-top-[5px] md:left-0 md:translate-x-0" />
              <p className="pr-anim text-[13px] font-medium tracking-[0.16em] text-gold">STEP 0{i + 1}</p>
              <h3 className="pr-anim mt-3 font-serif text-[2.1rem] font-normal text-ivory">{s.title}</h3>
              <p className="pr-anim mt-3 max-w-[270px] text-[15px] leading-[1.75] text-mist">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
