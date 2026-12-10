"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import type { Media } from "@/lib/media";

type Props = { items: Media[]; label: string; wide?: boolean };

/** Captioned project grid with a keyboard- and swipe-friendly lightbox. */
export default function Gallery({ items, label, wide = false }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const open = index !== null ? items[index] : null;

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setIndex((i) => (i === null ? i : (i + step + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [index, go]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".g-card", { autoAlpha: 0, y: 60 });
        ScrollTrigger.batch(".g-card", {
          start: "top 90%",
          once: true,
          onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.09, ease: "expo.out", overwrite: true }),
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <ul className={`grid gap-5 sm:grid-cols-2 md:gap-6 ${wide ? "" : "lg:grid-cols-3"}`}>
        {items.map((m, i) => (
          <li key={m.src} className="g-card">
            <button
              type="button"
              onClick={() => {
                setDir(1);
                setIndex(i);
              }}
              className="group block w-full text-left"
              aria-label={`View ${m.title} larger`}
            >
              <span className={`relative block overflow-hidden bg-coal-3 ${wide ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  sizes={wide ? "(min-width:640px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
                  placeholder="blur"
                  blurDataURL={m.blur}
                  className="object-cover transition-transform duration-[1.3s] ease-luxe group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
                <span className="absolute right-4 top-4 flex h-10 w-10 scale-75 items-center justify-center bg-coal/80 text-gold opacity-0 backdrop-blur transition-all duration-500 ease-luxe group-hover:scale-100 group-hover:opacity-100">
                  <Maximize2 size={16} strokeWidth={1.5} />
                </span>
              </span>
              <span className="block bg-plate px-5 py-4">
                <span className="block text-[14px] text-ivory transition-colors group-hover:text-gold-light">{m.title}</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{label}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && index !== null && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <div className="container-x flex h-20 items-center justify-between">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-muted">
                {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={() => setIndex(null)}
                aria-label="Close"
                autoFocus
                className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={open.src}
                  custom={dir}
                  className="absolute inset-0 px-4 md:px-24"
                  variants={{
                    enter: (d: number) => ({ x: `${d * 8}%`, opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (d: number) => ({ x: `${d * -8}%`, opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) go(1);
                    else if (info.offset.x > 80) go(-1);
                  }}
                >
                  <div className="relative h-full w-full">
                    <Image src={open.src} alt={open.alt} fill sizes="100vw" className="object-contain" draggable={false} />
                  </div>
                </motion.div>
              </AnimatePresence>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-coal/60 text-ivory transition-colors hover:border-gold hover:text-gold md:left-8 md:flex"
              >
                <ArrowLeft size={18} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-coal/60 text-ivory transition-colors hover:border-gold hover:text-gold md:right-8 md:flex"
              >
                <ArrowRight size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="container-x flex min-h-24 items-center justify-between gap-6 py-5">
              <div>
                <p className="font-serif text-[1.8rem] leading-tight text-ivory md:text-[2.2rem]">{open.title}</p>
                <p className="mt-1 max-w-2xl text-[13px] text-muted">{open.alt}</p>
              </div>
              <div className="flex gap-2 md:hidden">
                <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory">
                  <ArrowLeft size={18} strokeWidth={1.5} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next image" className="flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory">
                  <ArrowRight size={18} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
