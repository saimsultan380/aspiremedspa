import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary-gold" | "primary-navy" | "sapphire-invert" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

/**
 * Brand button tokens only — layout/usage defined per page design later.
 *
 * Field rules (Standard §5 / §5.5):
 * - primary-gold: light or navy fields — Polished Gold → Gold Deep, Midnight Navy label
 * - primary-navy: secondary — Aspire Sapphire → Sapphire Deep (not structural midnight)
 * - sapphire-invert: sapphire field only — white → Clean Ivory fill, Midnight Navy label
 * - ghost: light-field text link — Sapphire Deep → Midnight Navy
 */
const variants: Record<ButtonVariant, string> = {
  "primary-gold":
    "bg-polished-gold text-midnight-navy hover:bg-gold-deep",
  "primary-navy":
    "bg-aspire-sapphire text-clean-ivory hover:bg-sapphire-deep",
  "sapphire-invert":
    "bg-white text-midnight-navy hover:bg-clean-ivory",
  ghost:
    "bg-transparent text-sapphire-deep hover:text-midnight-navy",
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
