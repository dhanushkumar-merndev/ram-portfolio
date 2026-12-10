"use client";

import { useRef } from "react";
import { gsap, useGSAP, markIntroDone } from "@/lib/gsap";
import { Mark, Wordmark, Tagline } from "./brand/Logo";

const SEEN = "ibr-intro-seen";

/** Runs before hydration so returning visitors in the same session never see the curtain flash. */
const earlyScript = `document.documentElement.classList.add("js");try{if(sessionStorage.getItem("${SEEN}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-seen")}}catch(e){}`;

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const done = () => {
        document.body.classList.remove("is-loading");
        markIntroDone();
      };

      if (document.documentElement.classList.contains("intro-seen")) {
        gsap.set(root.current, { display: "none" });
        done();
        return;
      }

      const shapes = gsap.utils.toArray<SVGPathElement>(".pl-mark path");
      gsap.set(shapes, { attr: { stroke: "currentColor", "stroke-width": 1.25, "vector-effect": "non-scaling-stroke" } });

      gsap
        .timeline({ defaults: { ease: "power3.inOut" } })
        // 1. outline of the monogram draws in, roof first
        .fromTo(shapes, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.15, stagger: 0.09 })
        // 2. gold fills the outline
        .to(shapes, { fillOpacity: 1, duration: 0.55, ease: "power2.out", stagger: 0.04 }, "-=0.45")
        .to(shapes, { attr: { "stroke-width": 0 }, duration: 0.4 }, "<0.2")
        // 3. wordmark wipes in, tagline rules extend from the centre
        .fromTo(".pl-word", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power4.inOut" }, "-=0.55")
        .fromTo(".pl-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "expo.out" }, "-=0.35")
        .fromTo(".pl-tag", { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, "<0.1")
        // 4. curtain lifts to reveal the page
        .addLabel("lift", "+=0.35")
        .to(".pl-logo", { yPercent: -40, autoAlpha: 0, duration: 0.8, ease: "power3.in" }, "lift")
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.05, ease: "power4.inOut" }, "lift+=0.25")
        .add(done, "lift+=0.55")
        .set(root.current, { display: "none" })
        .add(() => sessionStorage.setItem(SEEN, "1"));
    },
    { scope: root },
  );

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      <div
        ref={root}
        className="preloader fixed inset-0 z-[100] flex items-center justify-center bg-coal [clip-path:inset(0_0_0_0)]"
        aria-hidden
      >
        <div className="pl-logo flex flex-col items-center px-8 text-gold">
          <Mark className="pl-mark h-24 w-auto md:h-32 [&_path]:[fill-opacity:0]" />
          <div className="pl-word mt-6 [clip-path:inset(0_100%_0_0)] md:mt-8">
            <Wordmark className="h-[18px] w-auto md:h-6" />
          </div>
          <div className="mt-3 flex items-center gap-3 md:mt-4">
            <span className="pl-rule h-px w-8 origin-right scale-x-0 bg-gold/70 md:w-12" />
            <Tagline className="pl-tag invisible h-[8px] w-auto md:h-[10px]" />
            <span className="pl-rule h-px w-8 origin-left scale-x-0 bg-gold/70 md:w-12" />
          </div>
        </div>
      </div>
    </>
  );
}
