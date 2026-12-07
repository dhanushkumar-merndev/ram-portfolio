"use client";

import { ArrowUp } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { nav, site } from "@/lib/content";
import LogoMark from "./LogoMark";
import { scrollToHash } from "./SmoothScroll";
import { whatsappLink } from "./Contact";

export default function Footer() {
  const social = [
    { label: "WhatsApp", href: whatsappLink(), icon: <FaWhatsapp size={17} /> },
    { label: "Instagram", href: `https://instagram.com/${site.instagram}`, icon: <FaInstagram size={17} /> },
  ];

  return (
    <footer className="bg-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <div className="flex items-center gap-4">
            <LogoMark className="h-14 w-auto" strokeWidth={16} />
            <div>
              <p className="text-[15px] tracking-[0.24em] text-gold-light">INTERIO BY RAM</p>
              <p className="mt-1.5 text-[9px] tracking-[0.26em] text-gold/75">INTERIOR DESIGN STUDIO</p>
            </div>
          </div>
          <p className="mt-6 max-w-xs text-[14px] leading-[1.75] text-mist">
            Residential and commercial interiors by {site.designer}, based in {site.cities}.
          </p>
        </div>

        <div>
          <p className="text-[13px] font-medium text-gold">Explore</p>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash(n.href);
                  }}
                  className="text-[15px] text-ivory/75 transition-colors hover:text-gold-light"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[13px] font-medium text-gold">Connect</p>
          <ul className="mt-5 space-y-3">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[15px] text-ivory/75 transition-colors hover:text-gold-light"
                >
                  <span className="text-gold">{s.icon}</span>
                  {s.label}
                </a>
              </li>
            ))}
            <li className="text-[15px] text-ivory/75">{site.phoneDisplay}</li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col items-start justify-between gap-4 border-t border-line py-6 text-[13px] text-mist sm:flex-row sm:items-center">
        <p>
          © {site.year} {site.name}. All rights reserved.
        </p>
        <button
          type="button"
          onClick={() => scrollToHash("#home")}
          className="group flex items-center gap-2 text-ivory/75 transition-colors hover:text-gold-light"
        >
          Back to top
          <ArrowUp size={15} strokeWidth={1.75} className="transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
