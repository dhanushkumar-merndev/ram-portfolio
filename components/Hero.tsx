"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP, onIntroDone } from "@/lib/gsap";
import { hero, site } from "@/lib/content";
import Button from "./ui/Button";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const split = SplitText.create(".hero-title", { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap.set(".hero-title", { autoAlpha: 1 });
      gsap.set(split.lines, { yPercent: 105 });
      gsap.set(".hero-fade", { autoAlpha: 0, y: 20 });
      gsap.set(".hero-media", { clipPath: "inset(0% 0% 0% 100%)" });
      gsap.set(".hero-img", { scale: 1.15 });

      const play = contextSafe!(() => {
        gsap
          .timeline()
          .to(".hero-media", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" }, 0)
          .to(".hero-img", { scale: 1, duration: 2, ease: "expo.out" }, 0.3)
          .to(split.lines, { yPercent: 0, stagger: 0.1, duration: 1.2 }, 0.35)
          .to(".hero-fade", { autoAlpha: 1, y: 0, stagger: 0.08, duration: 1 }, 0.7);
      });
      const off = onIntroDone(play);

      gsap.to(".hero-img-wrap", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      return () => {
        off();
        split.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      id="home"
      ref={root}
      className="relative grid bg-emerald-900 pt-20 md:pt-24 lg:h-[100svh] lg:min-h-[700px] lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)]"
    >
      <div className="flex flex-col justify-center px-5 pb-14 pt-14 md:px-10 lg:px-[max(2.5rem,calc((100vw-1360px)/2))] lg:pb-20 lg:pr-14 lg:pt-10">
        <p className="hero-fade eyebrow">Interior design studio · {site.cities}</p>
        <h1 className="hero-title invisible mt-6 font-serif text-[clamp(2.9rem,5vw,5.4rem)] font-light leading-[1.02] tracking-[-0.01em] text-ivory">
          Spaces shaped around <em className="font-normal text-gold-light">the way you live.</em>
        </h1>
        <p className="hero-fade mt-7 max-w-[30rem] text-[16px] leading-[1.75] text-ivory/75">
          Functional, personalised and timeless interiors for homes and workplaces — conceived with creativity and
          realised with technical precision.
        </p>
        <div className="hero-fade mt-10 flex flex-wrap items-center gap-3">
          <Button href="#contact">Start a project</Button>
          <Button href="#work" variant="ghost">
            View work
          </Button>
        </div>
        <p className="hero-fade mt-14 border-t border-line pt-6 text-[13px] text-mist">
          Led by {site.designer} · 6+ years in residential &amp; commercial interiors
        </p>
      </div>

      <div className="hero-media relative aspect-[4/3] overflow-hidden lg:aspect-auto">
        <div className="hero-img-wrap absolute -inset-y-[6%] inset-x-0">
          <Image src={hero.image} alt={hero.alt} fill priority sizes="(min-width:1024px) 56vw, 100vw" className="hero-img object-cover" />
        </div>
      </div>
    </section>
  );
}
