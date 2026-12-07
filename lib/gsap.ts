"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.1 });
}

/** Fired once the preloader curtain has lifted. */
export const INTRO_DONE = "intro:done";

export function onIntroDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if ((window as Window & { __introDone?: boolean }).__introDone) {
    cb();
    return () => {};
  }
  window.addEventListener(INTRO_DONE, cb, { once: true });
  return () => window.removeEventListener(INTRO_DONE, cb);
}

export function markIntroDone() {
  (window as Window & { __introDone?: boolean }).__introDone = true;
  // dispatch outside the caller's gsap.context so listeners resolve their own selectors
  setTimeout(() => window.dispatchEvent(new Event(INTRO_DONE)), 0);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
