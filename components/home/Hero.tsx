"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP, onIntroDone } from "@/lib/gsap";
import { hero, img } from "@/lib/site";
import Button from "../ui/Button";
import SplitHeading from "../ui/SplitHeading";

const bg = img("luxury/gallery-dining");

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".hero-fade", { autoAlpha: 0, y: 24 });
        gsap.set(".hero-media", { scale: 1.18 });
        const play = contextSafe!(() => {
          gsap
            .timeline()
            .to(".hero-media", { scale: 1, duration: 2.6, ease: "expo.out" }, 0)
            .to(".hero-fade", { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, 0.55);
        });
        const off = onIntroDone(play);

        // scrolling away: the room recedes, the copy lifts and fades
        gsap.to(".hero-drift", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-copy", {
          yPercent: -18,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "35% top", end: "bottom top", scrub: true },
        });
        return off;
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink" aria-labelledby="hero-title">
      <div className="hero-drift absolute inset-0">
        <div className="hero-media absolute inset-0">
          <Image
            src={bg.src}
            alt={bg.alt}
            fill
            preload
            sizes="100vw"
            placeholder="blur"
            blurDataURL={bg.blur}
            className="object-cover object-[70%_50%]"
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />

      <div className="hero-copy container-x relative flex flex-1 flex-col justify-center pb-28 pt-36 md:pb-32">
        <p className="hero-fade eyebrow max-w-[30ch] leading-relaxed md:max-w-none">{hero.eyebrow}</p>
        <SplitHeading
          as="h1"
          immediate
          delay={0.25}
          id="hero-title"
          className="display mt-7 text-[clamp(3.3rem,8.4vw,8.4rem)] text-ivory"
        >
          {hero.title.map((l) => (
            <span key={l} className="block">
              {`${l} `}
            </span>
          ))}
        </SplitHeading>
        <p className="hero-fade mt-8 max-w-[440px] text-[15px] leading-[1.75] text-ivory/80 md:text-base">{hero.copy}</p>
        <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button href="/contact">Start an enquiry</Button>
          <Button href="/portfolio" variant="text" arrow="down">
            View portfolio
          </Button>
        </div>
      </div>

      <div className="hero-fade container-x relative flex items-center justify-between border-t border-ivory/10 py-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/60">
        <span>{hero.footnote}</span>
        <span className="hidden items-center gap-2 sm:flex">
          Scroll to explore <ArrowDown size={13} strokeWidth={1.75} className="animate-bounce" />
        </span>
      </div>
    </section>
  );
}
