import { FaWhatsapp } from "react-icons/fa";
import { site, whatsappLink, img } from "@/lib/site";
import Eyebrow from "../ui/Eyebrow";
import SplitHeading from "../ui/SplitHeading";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import RevealImage from "../ui/RevealImage";

/** Closing invitation used at the foot of each page. */
export default function CtaBand({ n = "07" }: { n?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line/60 py-24 md:py-36" aria-labelledby="cta-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
        <div>
          <Eyebrow n={n}>Get in touch</Eyebrow>
          <SplitHeading id="cta-title" className="display mt-6 text-[clamp(3rem,7vw,6.5rem)] text-ivory">
            <span className="block">Let&rsquo;s work{" "}</span>
            <span className="block">together.</span>
          </SplitHeading>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-[440px] text-[15px] leading-[1.8] text-muted">
              Have a space in mind? Share a little about your project, or reach out directly to start the conversation.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button href="/contact">Start an enquiry</Button>
              <Button href={whatsappLink("Hello Ram, I'd like to discuss an interior project.")} variant="text" arrow="none" icon={<FaWhatsapp size={15} />}>
                {site.phoneDisplay}
              </Button>
            </div>
          </Reveal>
        </div>
        <RevealImage image={img("luxury/fireside-details")} sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[5/4]" from="right" />
      </div>
    </section>
  );
}
