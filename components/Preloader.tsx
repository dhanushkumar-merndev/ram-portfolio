"use client";

import { useRef } from "react";
import { gsap, useGSAP, markIntroDone } from "@/lib/gsap";
import LogoMark from "./LogoMark";

const SEEN = "ibr-intro-seen";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const done = () => {
        document.body.classList.remove("is-loading");
        markIntroDone();
      };

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || sessionStorage.getItem(SEEN)) {
        gsap.set(root.current, { display: "none" });
        done();
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.inOut" } })
        .from("[data-draw]", { drawSVG: "0%", duration: 0.9, stagger: 0.1 })
        .from("[data-window] rect", { scale: 0, transformOrigin: "50% 50%", stagger: 0.04, duration: 0.35, ease: "back.out(2)" }, "-=0.4")
        .from(".pl-word", { autoAlpha: 0, y: 12, duration: 0.6, ease: "expo.out" }, "-=0.3")
        .to(root.current, { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, "+=0.25")
        .add(done, "-=0.45")
        .set(root.current, { display: "none" })
        .add(() => sessionStorage.setItem(SEEN, "1"));
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center bg-emerald-950" aria-hidden>
      <div className="flex flex-col items-center">
        <LogoMark className="h-24 w-auto md:h-28" />
        <div className="pl-word mt-7 flex flex-col items-center">
          <span className="text-lg font-light tracking-[0.32em] text-gold-light md:text-xl">INTERIO BY RAM</span>
          <span className="mt-2.5 flex items-center gap-3 text-[10px] tracking-[0.3em] text-gold/80">
            <span className="h-px w-8 bg-gold/50" />
            INTERIOR DESIGN STUDIO
            <span className="h-px w-8 bg-gold/50" />
          </span>
        </div>
      </div>
    </div>
  );
}
