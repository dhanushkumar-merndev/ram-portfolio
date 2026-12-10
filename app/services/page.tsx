import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Process from "@/components/home/Process";
import CtaBand from "@/components/home/CtaBand";
import RevealImage from "@/components/ui/RevealImage";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbs, ld } from "@/components/site/JsonLd";
import { img, services, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interior Design Services",
  description:
    "Interior concept development, space planning, 3D visualisation, 2D working and production drawings, ceiling design and project coordination by interio_by_ram in Bengaluru and Trivandrum.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services | interio_by_ram" },
};

export default function ServicesPage() {
  return (
    <>
      {breadcrumbs([{ name: "Services", path: "/services" }])}
      {ld({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Interior design services",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            name: s.title,
            description: s.body,
            provider: { "@id": `${siteUrl}/#studio` },
            areaServed: ["Bengaluru", "Thiruvananthapuram"],
          },
        })),
      })}
      <PageHero
        n="02"
        eyebrow="What I do"
        title="Design, in detail."
        intro="From the first idea to the technical decisions that make a space possible, every layer is considered."
      />

      <section className="py-20 md:py-32">
        <div className="container-x space-y-24 md:space-y-36">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-32 items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-24"
            >
              <RevealImage
                image={img(s.image)}
                sizes="(min-width:768px) 50vw, 100vw"
                className={`aspect-[4/3] ${i % 2 ? "md:order-2" : ""}`}
                from={i % 2 ? "right" : "left"}
              />
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-gold">0{i + 1} /</p>
                <SplitHeading as="h2" className="display mt-5 text-[clamp(2.4rem,4.4vw,4rem)] text-ivory">
                  {s.title}
                </SplitHeading>
                <Reveal delay={0.1}>
                  <p className="mt-6 text-[17px] leading-[1.7] text-ivory/90">{s.short}</p>
                  <p className="mt-4 max-w-[480px] text-[15px] leading-[1.85] text-muted">{s.body}</p>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="bg-coal-2">
        <Process n="03" />
      </div>
      <CtaBand n="04" />
    </>
  );
}
