"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { about, site } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".ab-media",
          { clipPath: "inset(12% 12% 12% 12%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.5,
            ease: "expo.out",
            scrollTrigger: { trigger: ".ab-media", start: "top 80%" },
          },
        );
        gsap.fromTo(
          ".ab-img",
          { yPercent: -6, scale: 1.12 },
          { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".ab-media", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="py-24 md:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="ab-media relative aspect-[4/5] overflow-hidden lg:order-none">
          <div className="ab-img absolute inset-0">
            <Image src={about.image} alt={about.alt} fill sizes="(min-width:1024px) 45vw, 92vw" className="object-cover" />
          </div>
        </div>

        <div>
          <SectionHeading label="About the studio" title="A personal approach to every space." />
          <Reveal delay={0.15}>
            <p className="mt-8 text-[16px] leading-[1.85] text-ivory/75">
              I&apos;m {site.designer}, an independent interior designer with over six years of experience across
              residential and commercial projects. I design spaces that balance how they look, how they work, and the
              people who live or work within them.
            </p>
            <p className="mt-5 text-[16px] leading-[1.85] text-ivory/75">
              Every project is handled personally — from the first site visit and concept through to drawings,
              coordination and the final walk-through.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <ul className="mt-10 grid gap-x-8 border-t border-line sm:grid-cols-2">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 border-b border-line py-4 text-[15px] text-ivory/85">
                  <span className="mt-[0.6em] h-px w-4 shrink-0 bg-gold" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10">
              <p className="font-serif text-[1.75rem] italic text-ivory">{site.designer}</p>
              <p className="mt-1 text-[13px] text-mist">Founder &amp; principal designer, {site.name}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
