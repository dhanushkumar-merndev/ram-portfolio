"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { categories, byCategory } from "@/lib/site";
import Reveal from "../ui/Reveal";

const rows = categories.map((c) => ({ ...c, items: byCategory(c.id) }));

/** Editorial index of portfolio categories with a cover that follows the hovered row. */
export default function CategoryIndex() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
      <ul className="border-t border-line/70" onMouseLeave={() => setHover(null)}>
        {rows.map((c, i) => (
          <li key={c.id} className="border-b border-line/70">
            <Reveal delay={i * 0.06} y={30}>
              <Link
                href={`/portfolio/${c.slug}`}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                className="group flex items-center gap-5 py-6 md:py-8"
              >
                <span className="w-8 text-[11px] font-semibold tracking-[0.2em] text-muted">0{i + 1}</span>
                <span className="relative h-16 w-20 shrink-0 overflow-hidden lg:hidden">
                  <Image src={c.items[0].src} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span
                  className={`font-serif text-[2.1rem] leading-none transition-[color,transform] duration-500 ease-luxe md:text-[3.2rem] ${
                    hover === i ? "translate-x-3 text-gold-light" : "text-ivory"
                  }`}
                >
                  {c.label}
                </span>
                <span className="ml-auto flex items-center gap-4 text-[12px] text-muted">
                  <span className="hidden sm:inline">{c.items.length} images</span>
                  <ArrowUpRight size={20} strokeWidth={1.4} className="text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="relative hidden aspect-[4/5] overflow-hidden bg-coal-3 lg:block">
        <AnimatePresence initial={false}>
          {rows.map(
            (c, i) =>
              (hover ?? 0) === i && (
                <motion.div
                  key={c.id}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.3 } }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                >
                  <Image src={c.items[0].src} alt={c.items[0].alt} fill sizes="35vw" placeholder="blur" blurDataURL={c.items[0].blur} className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">{c.kicker}</p>
                    <p className="mt-2 max-w-xs text-[14px] leading-[1.6] text-ivory/85">{c.intro}</p>
                  </div>
                </motion.div>
              ),
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
