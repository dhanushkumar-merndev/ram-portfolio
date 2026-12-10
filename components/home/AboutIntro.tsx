import { about, img, site } from "@/lib/site";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import RevealImage from "../ui/RevealImage";
import SplitHeading from "../ui/SplitHeading";
import Button from "../ui/Button";

/** "01 / The designer": portrait-format image in an offset gold frame beside the introduction. */
export default function AboutIntro({ withLink = true }: { withLink?: boolean }) {
  return (
    <section className="py-24 md:py-36" aria-labelledby="designer-title">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[0.85fr_1fr] lg:gap-24">
        <div className="relative mr-6 mb-6 md:mr-10 md:mb-10">
          <Reveal y={0} className="absolute inset-0 translate-x-6 translate-y-6 border border-gold/60 md:translate-x-10 md:translate-y-10" aria-hidden>
            <span />
          </Reveal>
          <RevealImage image={img("luxury/dressing-corner")} sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[4/5]" />
        </div>

        <div>
          <Eyebrow n="01">The designer</Eyebrow>
          <SplitHeading id="designer-title" className="display mt-6 text-[clamp(2.75rem,5.4vw,5rem)] text-ivory">
            {about.title}
          </SplitHeading>
          <Reveal delay={0.1} className="mt-8 max-w-[560px] space-y-5 text-[15px] leading-[1.85] text-muted md:text-base">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 16)}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-line/70 pt-7">
            <p>
              <span className="font-serif text-[1.9rem] text-ivory">{site.designer}</span>
              <span className="ml-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Independent interior designer</span>
            </p>
            {withLink && (
              <Button href="/about" variant="text">
                More about the studio
              </Button>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
