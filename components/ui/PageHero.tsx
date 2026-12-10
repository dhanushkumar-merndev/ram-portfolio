import type { ReactNode } from "react";
import type { Media } from "@/lib/media";
import Eyebrow from "./Eyebrow";
import SplitHeading from "./SplitHeading";
import Reveal from "./Reveal";
import RevealImage from "./RevealImage";

type Props = {
  eyebrow: string;
  n?: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: Media;
  children?: ReactNode;
};

/** Opening block for inner pages: label, large heading, short intro and an optional wide image. */
export default function PageHero({ eyebrow, n, title, intro, image, children }: Props) {
  return (
    <section className="pt-36 md:pt-48">
      <div className="container-x">
        <Reveal y={16}>
          <Eyebrow n={n}>{eyebrow}</Eyebrow>
        </Reveal>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <SplitHeading as="h1" immediate className="display text-[clamp(3.1rem,8vw,7.5rem)] text-ivory">
            {title}
          </SplitHeading>
          {intro && (
            <Reveal delay={0.35} y={24}>
              <p className="max-w-md text-[15px] leading-[1.8] text-muted md:text-base lg:pb-4">{intro}</p>
            </Reveal>
          )}
        </div>
        {children}
      </div>
      {image && (
        <div className="container-x mt-14 md:mt-20">
          <RevealImage image={image} sizes="(min-width:1320px) 1320px, 100vw" className="aspect-[4/3] sm:aspect-[21/9]" parallax={10} preload />
        </div>
      )}
    </section>
  );
}
