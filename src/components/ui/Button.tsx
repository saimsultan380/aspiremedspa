import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary-gold" | "primary-navy" | "sapphire-invert" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

/**
 * Brand button tokens only — layout/usage defined per page design later.
 *
 * Field rules (Standard §5):
 * - Navy field → polished-gold fill + midnight-navy label
 * - Sapphire field → white fill + midnight-navy label (never gold on sapphire)
 * - Light fields → gold fill + midnight-navy label for primary conversion
 */
const variants: Record<ButtonVariant, string> = {
  "primary-gold":
    "bg-polished-gold text-midnight-navy hover:bg-polished-gold/90",
  "primary-navy":
    "bg-midnight-navy text-clean-ivory hover:bg-midnight-navy/90",
  "sapphire-invert":
    "bg-clean-ivory text-midnight-navy hover:bg-clean-ivory/90",
  ghost:
    "bg-transparent text-sapphire-deep underline-offset-4 hover:underline",
};

export function Button({
  className,
  variant = "primary-gold",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-[5px] px-6 py-3 font-body text-body font-semibold transition-colors duration-300 ease-out disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
