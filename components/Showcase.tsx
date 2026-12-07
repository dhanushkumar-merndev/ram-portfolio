"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { featured } from "@/lib/content";

export default function Showcase() {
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
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        // inner image parallax against the horizontal movement
        gsap.utils.toArray<HTMLElement>(".sc-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.to(".sc-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-emerald-950 py-24 min-[900px]:flex min-[900px]:h-screen min-[900px]:flex-col min-[900px]:justify-center min-[900px]:py-0">
      <div className="container-x flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Featured projects</p>
          <h2 className="mt-5 font-serif text-[clamp(2.25rem,4.2vw,3.9rem)] font-light leading-[1.08]">Recent spaces</h2>
        </div>
        <div className="hidden w-56 min-[900px]:block">
          <div className="h-px w-full bg-line">
            <div className="sc-progress h-px w-full origin-left scale-x-0 bg-gold" />
          </div>
          <p className="mt-3 text-right text-[13px] text-mist">{featured.length} projects</p>
        </div>
      </div>

      <div
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 min-[900px]:mt-14 min-[900px]:w-max min-[900px]:snap-none min-[900px]:gap-8 min-[900px]:overflow-visible min-[900px]:px-[max(2.5rem,calc((100vw-1360px)/2))] [scrollbar-width:none]"
      >
        {featured.map((p, i) => (
          <article
            key={p.title}
            className="group relative w-[82vw] shrink-0 snap-center min-[900px]:w-[min(52vw,760px)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden min-[900px]:aspect-[16/11]">
              <div className="sc-img absolute -inset-x-[14%] inset-y-0">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width:900px) 55vw, 85vw"
                  className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105"
                />
              </div>
              
            </div>
            <div className="mt-5 flex items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <h3 className="font-serif text-3xl font-normal text-ivory transition-colors duration-500 group-hover:text-gold-light md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-[14px] text-mist">{p.type}</p>
              </div>
              <span className="shrink-0 text-[13px] text-gold">
                {String(i + 1).padStart(2, "0")} · {p.place}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
