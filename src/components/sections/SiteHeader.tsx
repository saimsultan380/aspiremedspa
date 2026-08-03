"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

const navLinks = [
  { href: routes.about, label: "About" },
  { href: routes.services, label: "Services" },
  { href: routes.beautyInEveryShade, label: "Beauty in Every Shade" },
  { href: routes.providers, label: "Providers" },
  { href: routes.contact, label: "Contact" },
] as const;

type SiteHeaderProps = {
  /** Transparent over hero (navy field). Solid elsewhere later if needed. */
  variant?: "transparent" | "solid";
  className?: string;
};

export function SiteHeader({
  variant = "transparent",
  className,
}: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-50",
        variant === "solid" && "bg-midnight-navy",
        className,
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8 lg:px-10">
        <Link
          href={routes.home}
          className="shrink-0 text-clean-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polished-gold"
        >
          <span className="block font-display text-[1.65rem] font-medium leading-none tracking-[0.08em] md:text-[1.85rem]">
            ASPIRE
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 xl:gap-9 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-clean-ivory/90 transition-colors duration-300 ease-out hover:text-clean-ivory"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+18015550100"
            className="inline-flex items-center gap-2 font-body text-[0.75rem] font-semibold tracking-wide text-clean-ivory/90 transition-colors duration-300 ease-out hover:text-clean-ivory"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            <span className="sr-only xl:not-sr-only">(801) 555-0100</span>
          </a>
          <Link
            href={routes.contact}
            className="inline-flex items-center justify-center rounded-[5px] border border-clean-ivory/80 px-5 py-2.5 font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-clean-ivory transition-colors duration-300 ease-out hover:bg-clean-ivory hover:text-midnight-navy"
          >
            Book a Visit
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-clean-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <X className="h-6 w-6" strokeWidth={1.5} />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          )}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-clean-ivory/10 bg-midnight-navy/95 backdrop-blur-sm lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 font-body text-sm font-semibold uppercase tracking-[0.14em] text-clean-ivory"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+18015550100"
            className="py-3 font-body text-sm font-semibold text-cool-gray"
          >
            (801) 555-0100
          </a>
          <Link
            href={routes.contact}
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-[5px] bg-polished-gold px-5 py-3 font-body text-sm font-semibold uppercase tracking-[0.14em] text-midnight-navy"
          >
            Book a Visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
