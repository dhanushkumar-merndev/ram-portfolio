"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/site";

const types = ["Residential", "Commercial", "3D visualisation", "Technical drawings", "Other"];

/** Project enquiry that opens WhatsApp with the details written out, ready to send. */
export default function ContactForm() {
  const [sending, setSending] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      "Hello Ram, I'd like to discuss an interior project.",
      "",
      `Name: ${f.get("name")}`,
      `Phone / email: ${f.get("contact")}`,
      `Project type: ${f.get("type")}`,
      `Location: ${f.get("location")}`,
      "",
      `${f.get("message")}`,
    ];
    setSending(true);
    window.location.href = whatsappLink(lines.join("\n"));
    setTimeout(() => setSending(false), 2500);
  };

  const field =
    "w-full border-0 border-b border-ivory/20 bg-transparent px-0 py-3 text-[15px] text-ivory outline-none transition-colors placeholder:text-ivory/35 focus:border-gold";
  const label = "text-[10px] font-semibold uppercase tracking-[0.2em] text-gold";

  return (
    <form onSubmit={submit} aria-labelledby="enquiry-title">
      <p id="enquiry-title" className="eyebrow">
        Project enquiry
      </p>
      <p className="mt-3 max-w-md text-[14px] leading-[1.7] text-muted">
        Tell me what you&rsquo;re imagining. Sending opens WhatsApp with your details filled in, so nothing is stored on this site.
      </p>

      <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className={label}>Your name *</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Phone or email *</span>
          <input name="contact" required autoComplete="tel" placeholder="+91 or you@example.com" className={field} />
        </label>
        <label className="relative flex flex-col gap-1">
          <span className={label}>Project type *</span>
          <select name="type" required defaultValue="" className={`${field} appearance-none pr-8 invalid:text-ivory/35`}>
            <option value="" disabled>
              Select a project type
            </option>
            {types.map((t) => (
              <option key={t} className="bg-coal-2 text-ivory">
                {t}
              </option>
            ))}
          </select>
          <ChevronDown size={16} strokeWidth={1.5} className="pointer-events-none absolute bottom-3.5 right-0 text-gold" />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Project location *</span>
          <input name="location" required placeholder="City or area" className={field} />
        </label>
        <label className="flex flex-col gap-1 sm:col-span-2">
          <span className={label}>Tell me about your project *</span>
          <textarea name="message" required rows={4} placeholder="A few details about your space and what you have in mind…" className={`${field} resize-none`} />
        </label>
      </div>

      <button
        type="submit"
        disabled={sending}
        className="group mt-10 inline-flex items-center gap-3 bg-gold px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-light disabled:opacity-70"
      >
        <FaWhatsapp size={16} />
        {sending ? "Opening WhatsApp…" : "Send enquiry"}
        {!sending && <ArrowUpRight size={15} strokeWidth={1.75} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
      </button>
    </form>
  );
}
