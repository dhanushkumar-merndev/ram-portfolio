"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { nav, site } from "@/lib/content";
import { onIntroDone } from "@/lib/gsap";
import LogoMark from "./LogoMark";
import { scrollToHash } from "./SmoothScroll";

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => onIntroDone(() => setReady(true)), []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 500 && !open);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (e: MouseEvent, href: string) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => scrollToHash(href), wasOpen ? 400 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: !ready || hidden ? -100 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b border-line bg-emerald-950/90 backdrop-blur-lg"
      >
        <div className="container-x flex h-20 items-center justify-between md:h-24">
          <a href="#home" onClick={(e) => go(e, "#home")} className="flex items-center gap-3.5" aria-label={`${site.name} home`}>
            <LogoMark className="h-9 w-auto md:h-10" strokeWidth={20} />
            <span className="flex flex-col leading-none">
              <span className="text-[14px] tracking-[0.24em] text-gold-light">INTERIO BY RAM</span>
              <span className="mt-1.5 text-[9px] tracking-[0.26em] text-gold/75">INTERIOR DESIGN STUDIO</span>
            </span>
          </a>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Main">
            {nav.slice(0, -1).map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => go(e, n.href)}
                className={`relative py-2 text-[14px] tracking-[0.04em] transition-colors hover:text-gold-light ${
                  active === n.href ? "text-gold-light" : "text-ivory/80"
                }`}
              >
                {n.label}
                {active === n.href && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="bg-gold px-5 py-2.5 text-[13px] font-medium tracking-[0.06em] text-emerald-950 transition-colors hover:bg-gold-light"
            >
              Get in touch
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center text-gold-light lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-20 z-40 flex flex-col justify-between bg-emerald-950 px-5 pb-10 pt-6 md:top-24 lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={(e) => go(e, n.href)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line py-5 font-serif text-4xl font-light text-ivory"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center gap-6 text-gold-light">
              <a href={`https://wa.me/${site.phone}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm">
                <FaWhatsapp size={18} /> WhatsApp
              </a>
              <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm">
                <FaInstagram size={18} /> Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
