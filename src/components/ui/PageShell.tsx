import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageShellProps = {
  children?: ReactNode;
  title: string;
  locale?: "en" | "es";
  className?: string;
};

/**
 * Temporary route shell until page designs/content land.
 * Not a production design — only proves routes + brand tokens wire up.
 */
export function PageShell({
  children,
  title,
  locale = "en",
  className,
}: PageShellProps) {
  return (
    <main
      className={cn(
        "min-h-screen bg-clean-ivory font-body text-navy-charcoal",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-6 py-24">
        <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.18em] text-sapphire-deep">
          Aspire MedSpa · {locale === "es" ? "ES" : "EN"}
        </p>
        <h1 className="mt-4 font-display text-section font-medium text-navy-charcoal">
          {title}
        </h1>
        <p className="mt-4 text-body text-cool-gray-deep">
          {locale === "es"
            ? "Ruta preparada. Diseño y contenido pendientes."
            : "Route scaffolded. Design and content pending."}
        </p>
        {children}
      </div>
    </main>
  );
}
