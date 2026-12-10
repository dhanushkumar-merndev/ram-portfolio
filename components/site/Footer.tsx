import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import BackToTop from "./BackToTop";

const explore = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const connect = [
    { href: `mailto:${site.email}`, label: "Email" },
    { href: whatsappLink(), label: "WhatsApp" },
    { href: `tel:+${site.phone}`, label: site.phoneDisplay },
    { href: site.instagram.url, label: "Instagram" },
    { href: site.youtube.url, label: "YouTube" },
  ];
  const col = "text-[10px] font-semibold uppercase tracking-[0.22em] text-gold";
  const link = "text-[14px] text-ivory/80 transition-colors hover:text-gold-light";

  return (
    <footer className="border-t border-line/60 bg-coal">
      <div className="container-x grid gap-14 py-16 md:grid-cols-[1.4fr_2fr] md:py-24">
        <div>
          <Link href="/" aria-label="interio_by_ram home" className="inline-block">
            <Image src="/logo-tile.webp" alt="interio_by_ram logo" width={72} height={72} className="h-[72px] w-[72px]" />
          </Link>
          <p className="mt-6 font-serif text-[2rem] leading-none text-ivory">interio by ram</p>
          <p className="mt-2 text-[9px] font-semibold tracking-[0.3em] text-gold">INTERIOR DESIGN STUDIO</p>
          <p className="mt-6 max-w-sm text-[14px] leading-[1.75] text-muted">
            Independent interior design practice of {site.designer}, working across homes and commercial spaces in {site.citiesLabel}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div>
            <p className={col}>Explore</p>
            <ul className="mt-5 space-y-3">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={col}>Connect</p>
            <ul className="mt-5 space-y-3">
              {connect.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={link} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={col}>Locations</p>
            <ul className="mt-5 space-y-3">
              {site.cities.map((c) => (
                <li key={c} className="text-[14px] text-ivory/80">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container-x flex flex-col gap-4 border-t border-line/60 py-7 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.year} {site.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-8">
          <p>Independent interior design practice</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
