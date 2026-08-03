import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "ivory" | "sand" | "navy" | "sapphire";

type SectionProps = {
  children: ReactNode;
  tone?: SectionTone;
  className?: string;
  id?: string;
  as?: "section" | "div" | "aside";
};

/**
 * Structural section wrapper with brand field tones.
 * Navy/sapphire reserved for structural bands; ivory default interior.
 */
const tones: Record<SectionTone, string> = {
  ivory: "bg-clean-ivory text-navy-charcoal",
  sand: "bg-aspire-sand text-navy-charcoal",
  navy: "bg-midnight-navy text-clean-ivory",
  sapphire: "bg-aspire-sapphire text-clean-ivory",
};

export function Section({
  children,
  tone = "ivory",
  className,
  id,
  as: Tag = "section",
}: SectionProps) {
  return (
    <Tag id={id} className={cn(tones[tone], className)}>
      {children}
    </Tag>
  );
}

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/** Content width shell — spacing refined per page design later. */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-6 md:px-8", className)}>
      {children}
    </div>
  );
}
