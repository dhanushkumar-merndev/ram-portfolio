"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { categories, img, reel } from "@/lib/site";
import Eyebrow from "../ui/Eyebrow";
import SplitHeading from "../ui/SplitHeading";
import Button from "../ui/Button";

const items = reel.map(img);
const catOf = (id: string) => categories.find((c) => c.id === id)!;

/** "03 / Selected work": pinned horizontal reel on desktop, swipeable row on mobile. */
export default function Reel() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 1, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>(".reel-img").forEach((im) => {
          gsap.fromTo(
            im,
            { xPercent: -10 },
            { xPercent: 10, ease: "none", scrollTrigger: { trigger: im.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } },
          );
        });
        gsap.to(".reel-progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="reel-title"
      className="relative overflow-hidden bg-coal py-24 min-[900px]:flex min-[900px]:h-screen min-[900px]:flex-col min-[900px]:justify-center min-[900px]:py-0"
    >
      <div className="container-x flex flex-wrap items-end justify-between gap-8">
        <div>
          <Eyebrow n="03">Selected work</Eyebrow>
          <SplitHeading id="reel-title" className="display mt-6 text-[clamp(2.75rem,6vw,5.5rem)] text-ivory">
            A closer look.
          </SplitHeading>
        </div>
        <div className="flex items-center gap-8">
          <div className="hidden w-48 min-[900px]:block">
            <div className="h-px w-full bg-line">
              <div className="reel-progress h-px w-full origin-left scale-x-0 bg-gold" />
            </div>
          </div>
          <Button href="/portfolio" variant="outline">
            Full portfolio
          </Button>
        </div>
      </div>

      <div
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] min-[900px]:mt-14 min-[900px]:w-max min-[900px]:snap-none min-[900px]:gap-6 min-[900px]:overflow-visible min-[900px]:px-[max(2.5rem,calc((100vw-1320px)/2))]"
      >
        {items.map((m, i) => {
          const cat = catOf(m.category);
          return (
            <Link
              key={m.src}
              href={`/portfolio/${cat.slug}`}
              className={`group relative w-[80vw] shrink-0 snap-center ${i % 2 ? "min-[900px]:mt-16" : ""} min-[900px]:w-[min(44vw,640px)]`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-coal-3">
                <div className="reel-img absolute -inset-x-[12%] inset-y-0">
                  <Image
                    src={m.src}
                    alt={m.alt}
                    fill
                    sizes="(min-width:900px) 46vw, 82vw"
                    placeholder="blur"
                    blurDataURL={m.blur}
                    className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.06]"
                  />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-4 bg-plate px-5 py-4">
                <h3 className="font-serif text-[1.5rem] text-ivory transition-colors group-hover:text-gold-light md:text-[1.75rem]">{m.title}</h3>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{cat.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
