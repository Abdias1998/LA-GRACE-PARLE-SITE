import { type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-cream sm:text-4xl lg:text-[2.6rem] text-balance">
        {title}
      </h2>
      <span
        className={`mt-5 block h-1 w-16 rounded-full bg-gold ${align === "center" ? "mx-auto" : ""}`}
      />
      {subtitle ? (
        <p className="mt-5 text-base leading-relaxed text-mist">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}