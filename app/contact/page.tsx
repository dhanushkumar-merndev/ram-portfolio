import type { Metadata } from "next";
import { FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbs } from "@/components/site/JsonLd";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact an Interior Designer in Bengaluru & Trivandrum",
  description: `Start an interior design enquiry with interio_by_ram. WhatsApp or call ${site.phoneDisplay}, or email ${site.email}.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | interio_by_ram" },
};

export default function ContactPage() {
  const rows = [
    { k: "Based in", v: site.citiesLabel },
    { k: "Email", v: site.email, href: `mailto:${site.email}` },
    { k: "Phone", v: site.phoneDisplay, href: `tel:+${site.phone}` },
  ];
  const socials = [
    { label: "WhatsApp", handle: site.phoneDisplay, href: whatsappLink(), icon: <FaWhatsapp size={16} /> },
    { label: "Instagram", handle: `@${site.instagram.handle}`, href: site.instagram.url, icon: <FaInstagram size={16} /> },
    { label: "YouTube", handle: site.youtube.handle, href: site.youtube.url, icon: <FaYoutube size={16} /> },
  ];

  return (
    <>
      {breadcrumbs([{ name: "Contact", path: "/contact" }])}
      <PageHero
        n="07"
        eyebrow="Get in touch"
        title={
          <>
            <span className="block">{"Let’s work "}</span>
            <span className="block">together.</span>
          </>
        }
      />
      <section className="pb-24 pt-14 md:pb-36 md:pt-20">
        <div className="container-x grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <Reveal delay={0.4}>
            <p className="max-w-md text-[15px] leading-[1.8] text-muted">
              Have a space in mind? Share a little about your project, or reach out directly to start the conversation.
            </p>
            <dl className="mt-10 border-t border-line/70">
              {rows.map((r) => (
                <div key={r.k} className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-b border-line/70 py-5">
                  <dt className="w-24 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{r.k}</dt>
                  <dd className="text-[15px] text-ivory">
                    {r.href ? (
                      <a href={r.href} className="transition-colors hover:text-gold-light">
                        {r.v}
                      </a>
                    ) : (
                      r.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 text-[14px] text-ivory/85 transition-colors hover:text-gold-light"
                  >
                    <span className="text-gold">{s.icon}</span>
                    {s.label}
                    <span className="text-muted group-hover:text-gold-light">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.5} className="border border-line/70 bg-coal-2 p-6 sm:p-10 md:p-12">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
