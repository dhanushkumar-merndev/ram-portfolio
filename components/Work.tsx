"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { Plus, X } from "lucide-react";
import { work, workTabs, type WorkCategory, type WorkItem } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Drawing from "./Drawing";

function Media({ item, sizes }: { item: WorkItem; sizes: string }) {
  if (item.drawing) return <Drawing kind={item.drawing} />;
  return <Image src={item.image!} alt={item.alt ?? item.title} fill sizes={sizes} className="object-cover" />;
}

export default function Work() {
  const [tab, setTab] = useState<WorkCategory>("residential");
  const [openId, setOpenId] = useState<string | null>(null);
  const items = work.filter((w) => w.category === tab);
  const open = work.find((w) => w.id === openId) ?? null;

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const list = work.filter((w) => w.category === open.category);
        const i = list.findIndex((w) => w.id === open.id);
        const next = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
        setOpenId(next.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open]);

  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          label="Portfolio"
          title="Selected work"
          intro="Completed interiors, visualisations and the technical drawings behind them."
        />

        <Reveal delay={0.1}>
          <LayoutGroup>
            <div
              role="tablist"
              aria-label="Work categories"
              className="mt-14 flex gap-1 overflow-x-auto border-b border-line [scrollbar-width:none]"
            >
              {workTabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative shrink-0 px-5 pb-4 pt-3 text-[14px] tracking-[0.03em] transition-colors duration-300 ${
                    tab === t.id ? "text-gold-light" : "text-mist hover:text-ivory"
                  }`}
                >
                  {t.label}
                  {tab === t.id && (
                    <motion.span layoutId="work-tab" className="absolute inset-x-0 -bottom-px h-px bg-gold" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.div layout className="mt-10 grid auto-rows-[260px] gap-5 sm:grid-cols-2 md:auto-rows-[300px] lg:grid-cols-3 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                onClick={() => setOpenId(item.id)}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.3 } }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
                className={`group relative overflow-hidden bg-emerald-900 text-left ${item.tall ? "row-span-2" : ""}`}
                aria-label={`Open ${item.title}`}
              >
                <motion.div layoutId={`media-${item.id}`} className="absolute inset-0 transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.06]">
                  <Media item={item} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-serif text-[1.75rem] font-normal leading-tight text-ivory">{item.title}</h3>
                  <p className="mt-1 text-[13px] text-ivory/70">{item.caption}</p>
                </div>
                <span className="absolute right-5 top-5 flex h-10 w-10 scale-0 items-center justify-center rounded-full bg-gold text-emerald-950 transition-transform duration-500 ease-luxe group-hover:scale-100">
                  <Plus size={18} strokeWidth={1.75} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <button type="button" aria-label="Close" className="absolute inset-0 bg-ink/90 backdrop-blur-md" onClick={() => setOpenId(null)} />
            <div className="relative w-full max-w-6xl">
              <motion.div layoutId={`media-${open.id}`} className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/10]">
                <Media item={open} sizes="90vw" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
                exit={{ opacity: 0 }}
                className="mt-5 flex items-end justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif text-3xl text-ivory md:text-4xl">{open.title}</h3>
                  <p className="mt-1 text-[14px] text-mist">{open.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  aria-label="Close"
                  className="flex h-11 w-11 items-center justify-center border border-gold/50 text-gold-light transition-colors hover:bg-gold hover:text-emerald-950"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
