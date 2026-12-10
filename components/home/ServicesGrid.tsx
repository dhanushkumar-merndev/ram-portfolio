"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { services } from "@/lib/site";
import Eyebrow from "../ui/Eyebrow";
import SplitHeading from "../ui/SplitHeading";
import Reveal from "../ui/Reveal";

/** "02 / What I do": six bordered cells on black, as in the studio's design. */
export default function ServicesGrid({ n = "02" }: { n?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".svc-cell", {
          autoAlpha: 0,
          y: 50,
          duration: 1.2,
          stagger: { each: 0.08, grid: "auto", from: "start" },
          ease: "expo.out",
          scrollTrigger: { trigger: ".svc-grid", start: "top 80%", once: true },
        });
        gsap.from(".svc-rule", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.4,
          stagger: 0.08,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".svc-grid", start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink py-24 md:py-36" aria-labelledby="services-title">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Eyebrow n={n}>What I do</Eyebrow>
            <SplitHeading id="services-title" className="display mt-6 text-[clamp(2.75rem,6vw,5.5rem)] text-ivory">
              Design, in detail.
            </SplitHeading>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-[15px] leading-[1.8] text-muted">
              From the first idea to the technical decisions that make a space possible, every layer is considered.
            </p>
          </Reveal>
        </div>

        <ol className="svc-grid mt-14 grid border-l border-t border-line/70 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
          {services.map((s, i) => (
            <li key={s.slug} className="svc-cell border-b border-r border-line/70">
              <Link
                href={`/services#${s.slug}`}
                className="group relative flex h-full min-h-[250px] flex-col p-7 transition-colors duration-500 hover:bg-coal-2 md:min-h-[290px] md:p-9"
              >
                <span className="svc-rule absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover:scale-x-100" />
                <span className="flex items-center justify-between text-[11px] font-semibold tracking-[0.2em] text-muted">
                  0{i + 1} /
                  <ArrowUpRight size={16} strokeWidth={1.5} className="text-gold opacity-0 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </span>
                <h3 className="mt-auto pt-16 font-serif text-[1.9rem] leading-[1.1] text-ivory transition-colors duration-500 group-hover:text-gold-light">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-[300px] text-[14px] leading-[1.7] text-muted">{s.short}</p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
