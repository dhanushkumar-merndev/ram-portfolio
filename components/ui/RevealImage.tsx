"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Media } from "@/lib/media";

type Props = {
  image: Media;
  sizes: string;
  className?: string;
  /** Vertical drift of the image inside its frame, in percent. 0 disables parallax. */
  parallax?: number;
  from?: "bottom" | "left" | "right";
  preload?: boolean;
};

const clipFrom = { bottom: "inset(100% 0 0 0)", left: "inset(0 100% 0 0)", right: "inset(0 0 0 100%)" };

/** Image that is uncovered by a clip-path wipe, then drifts gently while scrolling. */
export default function RevealImage({ image, sizes, className = "", parallax = 8, from = "bottom", preload }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const inner = root.current!.querySelector(".ri-inner");
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .fromTo(root.current, { clipPath: clipFrom[from] }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" })
          .fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.9, ease: "expo.out" }, 0.1);
        if (parallax) {
          gsap.fromTo(
            root.current!.querySelector(".ri-drift"),
            { yPercent: -parallax },
            { yPercent: parallax, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative overflow-hidden bg-coal-3 ${className}`}>
      <div className="ri-drift absolute -inset-y-[10%] inset-x-0">
        <div className="ri-inner absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            placeholder="blur"
            blurDataURL={image.blur}
            preload={preload}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
