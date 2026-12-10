"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { nav, site, whatsappLink } from "@/lib/site";
import { Lockup } from "../brand/Logo";
import { gsap, useGSAP, onIntroDone } from "@/lib/gsap";

export default function Nav() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 480 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the menu after navigating
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  useGSAP(
    (_, contextSafe) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.set(".nav-in", { autoAlpha: 0, y: -14 });
      return onIntroDone(contextSafe!(() => gsap.to(".nav-in", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.06, delay: 0.35 })));
    },
    { scope: header },
  );

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        ref={header}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-luxe ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled || open ? "border-b border-line/50 bg-coal/90 backdrop-blur-lg" : "border-b border-transparent bg-gradient-to-b from-ink/60 to-transparent"}`}
      >
        <div className="container-x flex h-[76px] items-center justify-between md:h-[84px]">
          <Link href="/" aria-label="interio_by_ram home" className="nav-in relative z-10">
            <Lockup />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active(l.href) ? "page" : undefined}
                className={`nav-in group relative py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  active(l.href) ? "text-gold" : "text-ivory/80 hover:text-ivory"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ease-luxe ${
                    active(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
            <Link
              href="/contact"
              className="nav-in group inline-flex items-center gap-2 border border-ivory/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold hover:text-gold-light"
            >
              Let&rsquo;s talk
              <ArrowUpRight size={14} strokeWidth={1.75} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="nav-in relative z-10 -mr-2 flex h-11 w-11 items-center justify-center text-ivory md:hidden"
          >
            {open ? <X size={24} strokeWidth={1.4} /> : <Menu size={24} strokeWidth={1.4} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-coal px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[...nav, { href: "/contact", label: "Contact" }].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line/60"
                >
                  <Link href={l.href} className={`flex items-baseline justify-between py-5 font-serif text-[2.6rem] leading-none ${active(l.href) ? "text-gold" : "text-ivory"}`}>
                    {l.label}
                    <span className="font-sans text-[11px] tracking-[0.2em] text-gold">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-auto flex flex-col gap-5">
              <a href={`mailto:${site.email}`} className="text-[15px] text-muted">
                {site.email}
              </a>
              <div className="flex items-center gap-6 text-gold">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <FaWhatsapp size={22} />
                </a>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <FaInstagram size={22} />
                </a>
                <a href={site.youtube.url} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <FaYoutube size={22} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
