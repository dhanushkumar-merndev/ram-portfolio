"use client";

import type { MouseEvent, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { scrollToHash } from "../SmoothScroll";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  icon?: ReactNode;
  className?: string;
};

export default function Button({ href, children, variant = "solid", icon, className = "" }: Props) {
  const external = href.startsWith("http");
  const onClick = (e: MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToHash(href);
    }
  };
  const styles =
    variant === "solid"
      ? "bg-gold text-emerald-950 hover:bg-gold-light"
      : "border border-gold/50 text-ivory hover:border-gold hover:bg-gold/10";

  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-3 px-6 py-3.5 text-[13px] font-medium tracking-[0.06em] transition-colors duration-300 ${styles} ${className}`}
    >
      {icon}
      {children}
      {!icon && (
        <ArrowUpRight
          size={16}
          strokeWidth={1.75}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
