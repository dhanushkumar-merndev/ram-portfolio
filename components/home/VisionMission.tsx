import { vision, mission } from "@/lib/site";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import SplitHeading from "../ui/SplitHeading";

export default function VisionMission({ start = 4 }: { start?: number }) {
  const blocks = [
    { label: "Vision", ...vision },
    { label: "Mission", ...mission },
  ];
  return (
    <section className="bg-coal-2 py-24 md:py-36">
      <div className="container-x grid md:grid-cols-2">
        {blocks.map((b, i) => (
          <div key={b.label} className={`py-10 md:py-4 ${i ? "border-t border-line/70 md:border-l md:border-t-0 md:pl-16 lg:pl-24" : "md:pr-16 lg:pr-24"}`}>
            <Eyebrow n={`0${start + i}`}>{b.label}</Eyebrow>
            <SplitHeading className="display mt-6 text-[clamp(2.4rem,4.2vw,3.9rem)] text-ivory">{b.title}</SplitHeading>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-[460px] text-[15px] leading-[1.85] text-muted">{b.body}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
