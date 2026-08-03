import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type IconBadgeProps = {
  children: ReactNode;
  className?: string;
  /** Sand is default on light fields; soft sapphire tint for variety — never gold fill. */
  tone?: "sand" | "sapphire-soft";
};

export function IconBadge({
  children,
  className,
  tone = "sand",
}: IconBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full p-3",
        tone === "sand" ? "bg-aspire-sand" : "bg-aspire-sapphire/10",
        className,
      )}
    >
      {children}
    </div>
  );
}
