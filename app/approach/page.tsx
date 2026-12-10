import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import VisionMission from "@/components/home/VisionMission";
import Process from "@/components/home/Process";
import CtaBand from "@/components/home/CtaBand";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbs } from "@/components/site/JsonLd";
import { img, principles } from "@/lib/site";

export const metadata: Metadata = {
  title: "Design Approach, Vision & Process",
  description:
    "The vision, mission and four-step process behind every interio_by_ram interior: discover, develop, detail and deliver.",
  alternates: { canonical: "/approach" },
  openGraph: { url: "/approach", title: "Approach | interio_by_ram" },
};

export default function ApproachPage() {
  return (
    <>
      {breadcrumbs([{ name: "Approach", path: "/approach" }])}
      <PageHero
        n="04"
        eyebrow="Approach"
        title={
          <>
            <span className="block">{"Thoughtful ideas, "}</span>
            <span className="block">thoughtfully realised.</span>
          </>
        }
        intro="Good interiors come from listening carefully, deciding clearly and following through on site. This is how that happens."
        image={img("luxury/evening-dining")}
      />
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-px bg-line/70 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="bg-coal p-8 md:p-10">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-muted">0{i + 1} /</p>
              <h2 className="mt-10 font-serif text-[2rem] text-ivory">{p.title}</h2>
              <p className="mt-4 text-[14px] leading-[1.75] text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <VisionMission />
      <Process n="06" />
      <CtaBand n="07" />
    </>
  );
}
