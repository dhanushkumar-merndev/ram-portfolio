import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AboutIntro from "@/components/home/AboutIntro";
import VisionMission from "@/components/home/VisionMission";
import CtaBand from "@/components/home/CtaBand";
import Eyebrow from "@/components/ui/Eyebrow";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import { breadcrumbs } from "@/components/site/JsonLd";
import { about, img, principles, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Ramanath A.R., Interior Designer",
  description: `Meet ${site.designer}, the independent interior designer behind interio_by_ram, with 6+ years of residential and commercial interior design across Bengaluru and Trivandrum.`,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About the designer | interio_by_ram" },
};

export default function AboutPage() {
  return (
    <>
      {breadcrumbs([{ name: "About", path: "/about" }])}
      <PageHero
        eyebrow="About the studio"
        title={
          <>
            <span className="block">{"Independent, "}</span>
            <span className="block">personal, precise.</span>
          </>
        }
        intro="interio_by_ram is a one-designer studio. You work directly with the person drawing your space, from the first conversation to the last day on site."
        image={img("residential/sculptural-living")}
      />
      <AboutIntro withLink={false} />

      <section className="bg-ink py-24 md:py-36" aria-labelledby="expertise-title">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <Eyebrow n="02">Expertise</Eyebrow>
            <SplitHeading id="expertise-title" className="display mt-6 text-[clamp(2.6rem,5vw,4.6rem)] text-ivory">
              From concept to site execution.
            </SplitHeading>
          </div>
          <Reveal delay={0.1}>
            <ul className="grid border-t border-line/70 sm:grid-cols-2">
              {about.expertise.map((e, i) => (
                <li key={e} className="flex items-baseline gap-4 border-b border-line/70 py-5 sm:odd:pr-6">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-gold">0{i + 1}</span>
                  <span className="text-[15px] text-ivory">{e}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-36" aria-labelledby="principles-title">
        <div className="container-x">
          <Eyebrow n="03">Principles</Eyebrow>
          <SplitHeading id="principles-title" className="display mt-6 max-w-3xl text-[clamp(2.6rem,5vw,4.6rem)] text-ivory">
            What every project is built on.
          </SplitHeading>
          <div className="mt-14 grid gap-px bg-line/70 md:mt-20 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="bg-coal p-8 md:p-10">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-muted">0{i + 1} /</p>
                <h3 className="mt-10 font-serif text-[2rem] text-ivory">{p.title}</h3>
                <p className="mt-4 text-[14px] leading-[1.75] text-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VisionMission />
      <CtaBand n="06" />
    </>
  );
}
