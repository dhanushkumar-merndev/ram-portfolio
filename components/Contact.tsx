"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, MapPin, Phone, ArrowRight } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { site } from "@/lib/content";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const types = ["Full home interior", "Single room", "Commercial / office", "3D visualisation", "Working drawings"];

export function whatsappLink(text?: string) {
  return `https://wa.me/${site.phone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export default function Contact() {
  const [sending, setSending] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hello Ram, I'd like to discuss an interior project.`,
      ``,
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("contact")}`,
      `Project: ${f.get("type")}`,
      f.get("location") ? `Location: ${f.get("location")}` : "",
      f.get("message") ? `\n${f.get("message")}` : "",
    ].filter((l) => l !== "");
    setSending(true);
    window.location.href = whatsappLink(lines.join("\n"));
    setTimeout(() => setSending(false), 2500);
  };

  const field =
    "w-full border-0 border-b border-ivory/25 bg-transparent px-0 py-3 text-[16px] text-ivory outline-none transition-colors placeholder:text-ivory/40 focus:border-gold";
  const label = "text-[13px] font-medium text-gold";

  const details = [
    { icon: <FaWhatsapp size={18} />, k: "WhatsApp", v: site.phoneDisplay, href: whatsappLink() },
    { icon: <Phone size={17} strokeWidth={1.6} />, k: "Call", v: site.phoneDisplay, href: `tel:+${site.phone}` },
    { icon: <FaInstagram size={18} />, k: "Instagram", v: `@${site.instagram}`, href: `https://instagram.com/${site.instagram}` },
    { icon: <MapPin size={17} strokeWidth={1.6} />, k: "Studio", v: site.cities },
  ];

  return (
    <section id="contact" className="bg-emerald-900 py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div>
          <SectionHeading
            label="Contact"
            title="Let's talk about your space."
            intro="Share a few details and the form will open WhatsApp with your message ready to send. I usually reply within a day."
          />
          <Reveal delay={0.2}>
            <ul className="mt-12 border-t border-line">
              {details.map((d) => (
                <li key={d.k} className="border-b border-line">
                  {d.href ? (
                    <a
                      href={d.href}
                      target={d.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 py-5 transition-colors hover:text-gold-light"
                    >
                      <span className="text-gold">{d.icon}</span>
                      <span className="w-24 text-[13px] text-mist">{d.k}</span>
                      <span className="text-[16px] text-ivory group-hover:text-gold-light">{d.v}</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-5">
                      <span className="text-gold">{d.icon}</span>
                      <span className="w-24 text-[13px] text-mist">{d.k}</span>
                      <span className="text-[16px] text-ivory">{d.v}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form onSubmit={submit} className="border border-line bg-emerald-950/60 p-6 sm:p-8 md:p-12">
            <h3 className="font-serif text-[2rem] leading-tight text-ivory">Start a project</h3>
            <p className="mt-2 text-[15px] text-mist">Takes under a minute.</p>

            <div className="mt-9 grid gap-8 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className={label}>Name</span>
                <input name="name" required autoComplete="name" placeholder="Your full name" className={field} />
              </label>
              <label className="flex flex-col gap-1">
                <span className={label}>Phone</span>
                <input name="contact" required type="tel" autoComplete="tel" placeholder="+91" className={field} />
              </label>
              <label className="relative flex flex-col gap-1">
                <span className={label}>Project type</span>
                <select name="type" required defaultValue="" className={`${field} appearance-none pr-8 invalid:text-ivory/40`}>
                  <option value="" disabled>
                    Select one
                  </option>
                  {types.map((t) => (
                    <option key={t} className="bg-emerald-900 text-ivory">
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} strokeWidth={1.5} className="pointer-events-none absolute bottom-3.5 right-0 text-gold" />
              </label>
              <label className="flex flex-col gap-1">
                <span className={label}>Location</span>
                <input name="location" placeholder="e.g. Whitefield, Bengaluru" className={field} />
              </label>
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className={label}>About your space</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Size, rooms, timeline, anything you have in mind"
                  className={`${field} resize-none`}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="group mt-10 inline-flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-[14px] font-medium tracking-[0.04em] text-emerald-950 transition-colors hover:bg-gold-light disabled:opacity-70 sm:w-auto"
            >
              <FaWhatsapp size={18} />
              {sending ? "Opening WhatsApp…" : "Send on WhatsApp"}
              {!sending && <ArrowRight size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-x-1" />}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
