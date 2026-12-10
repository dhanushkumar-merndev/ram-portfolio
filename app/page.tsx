import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutIntro from "@/components/home/AboutIntro";
import ServicesGrid from "@/components/home/ServicesGrid";
import Reel from "@/components/home/Reel";
import CategoryIndex from "@/components/home/CategoryIndex";
import VisionMission from "@/components/home/VisionMission";
import Process from "@/components/home/Process";
import CtaBand from "@/components/home/CtaBand";
import Eyebrow from "@/components/ui/Eyebrow";
import SplitHeading from "@/components/ui/SplitHeading";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <ServicesGrid />
      <Reel />
      <section className="py-24 md:py-36" aria-labelledby="explore-title">
        <div className="container-x">
          <Eyebrow>Explore the practice</Eyebrow>
          <SplitHeading id="explore-title" className="display mb-14 mt-6 text-[clamp(2.4rem,4.6vw,4.2rem)] text-ivory md:mb-20">
            Interiors, visualisation and material studies.
          </SplitHeading>
          <CategoryIndex />
        </div>
      </section>
      <VisionMission />
      <Process />
      <CtaBand />
    </>
  );
}
