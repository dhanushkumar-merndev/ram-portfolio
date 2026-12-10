import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "text";
  icon?: ReactNode;
  arrow?: "up" | "down" | "none";
  className?: string;
};

/** Uppercase, tightly tracked buttons in the studio's style. */
export default function Button({ href, children, variant = "solid", icon, arrow = "up", className = "" }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const Arrow = arrow === "down" ? ArrowDownRight : ArrowUpRight;
  const styles = {
    solid: "bg-gold px-6 py-3.5 text-ink hover:bg-gold-light",
    outline: "border border-ivory/30 px-6 py-3.5 text-ivory hover:border-gold hover:text-gold-light",
    text: "border-b border-ivory/40 py-1.5 text-ivory hover:border-gold hover:text-gold-light",
  }[variant];
  const cls = `group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${styles} ${className}`;
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow !== "none" && (
        <Arrow
          size={15}
          strokeWidth={1.75}
          className={`transition-transform duration-300 ${arrow === "down" ? "group-hover:translate-y-0.5" : "group-hover:-translate-y-0.5"} group-hover:translate-x-0.5`}
        />
      )}
    </>
  );

  return external ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
