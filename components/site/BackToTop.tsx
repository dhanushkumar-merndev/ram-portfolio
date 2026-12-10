"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="group inline-flex items-center gap-2 text-ivory/80 transition-colors hover:text-gold-light"
    >
      Back to top
      <ArrowUp size={14} strokeWidth={1.75} className="transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
