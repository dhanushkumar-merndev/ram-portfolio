import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CategoryIndex from "@/components/home/CategoryIndex";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/home/CtaBand";
import Eyebrow from "@/components/ui/Eyebrow";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { breadcrumbs } from "@/components/site/JsonLd";
import { byCategory, categories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio: Residential, Commercial & 3D Visualisation",
  description:
    "Selected interior design work by interio_by_ram: residential and luxury homes, cafés and restaurants, 3D visualisation and moodboards.",
  alternates: { canonical: "/portfolio" },
  openGraph: { url: "/portfolio", title: "Portfolio | interio_by_ram" },
};

const highlights = ["residential", "luxury", "commercial"] as const;

export default function PortfolioPage() {
  return (
    <>
      {breadcrumbs([{ name: "Portfolio", path: "/portfolio" }])}
      <PageHero
        n="03"
        eyebrow="Selected work"
        title="A closer look."
        intro="Explore the practice across interiors, visualisation and material studies."
      >
        <div className="mt-16 md:mt-24">
          <CategoryIndex />
        </div>
      </PageHero>

      {highlights.map((id) => {
        const cat = categories.find((c) => c.id === id)!;
        return (
          <section key={id} className="pt-24 md:pt-36" aria-labelledby={`${id}-title`}>
            <div className="container-x">
              <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Eyebrow>{cat.kicker}</Eyebrow>
                  <SplitHeading id={`${id}-title`} className="display mt-5 text-[clamp(2.4rem,4.6vw,4.2rem)] text-ivory">
                    {cat.title}
                  </SplitHeading>
                  <Reveal delay={0.1}>
                    <p className="mt-5 max-w-lg text-[15px] leading-[1.8] text-muted">{cat.intro}</p>
                  </Reveal>
                </div>
                <Button href={`/portfolio/${cat.slug}`} variant="outline">
                  View all {byCategory(id).length}
                </Button>
              </div>
              <Gallery items={byCategory(id).slice(0, 6)} label={cat.label} />
            </div>
          </section>
        );
      })}

      <div className="pt-24 md:pt-36">
        <CtaBand n="04" />
      </div>
    </>
  );
}
