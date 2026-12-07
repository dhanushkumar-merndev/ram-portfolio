"use client";

import { motion, useReducedMotion } from "motion/react";
import { Lightbulb, LayoutDashboard, Box, PencilRuler, Lamp, Handshake, type LucideIcon } from "lucide-react";
import { services } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

const icons: LucideIcon[] = [Lightbulb, LayoutDashboard, Box, PencilRuler, Lamp, Handshake];

export default function Services() {
  const reduce = useReducedMotion();
  return (
    <section id="services" className="bg-emerald-900 py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <SectionHeading
            label="Services"
            title="Design, carried through every detail."
            intro="From the first idea to the technical decisions that make a space buildable — one designer, start to finish."
          />
          <Reveal delay={0.2} className="mt-10">
            <Button href="#contact" variant="ghost">
              Discuss your project
            </Button>
          </Reveal>
        </div>

        <ul className="border-t border-line">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <motion.li
                key={s.title}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
                className="group grid grid-cols-[auto_1fr] gap-6 border-b border-line py-8 md:gap-8 md:py-9"
              >
                <span className="flex h-12 w-12 items-center justify-center border border-gold/35 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-emerald-950">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-serif text-[1.7rem] leading-tight text-ivory md:text-[1.9rem]">{s.title}</h3>
                  <p className="mt-2 max-w-lg text-[15px] leading-[1.75] text-mist">{s.body}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
