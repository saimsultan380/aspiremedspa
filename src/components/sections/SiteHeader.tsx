"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  className?: string;
};

/**
 * Interaction colors (Brand Standard):
 * - Nav on navy/hero: Clean Ivory → Aspire Sapphire
 * - Text link on light: Sapphire Deep → Midnight Navy
 * - Primary gold: Polished Gold → Gold Deep (Midnight Navy label)
 */
export function SiteHeader({ className }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHome = pathname === "/" || pathname === "/es";
  /** Top of home: no bg, ivory nav. Scrolled / menu / interior pages: glass + light-field links. */
  const elevated = scrolled || open || !isHome;
  const onNavy = !elevated;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,backdrop-filter,border-color] duration-300 ease-out",
        elevated
          ? "border-navy-charcoal/8 bg-white/90 shadow-[0_1px_0_rgba(13,36,64,0.04)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
        className,
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8 lg:px-10">
        <Link
          href={routes.home}
          className={cn(
            "shrink-0 transition-colors duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polished-gold",
            onNavy
              ? "text-clean-ivory hover:text-aspire-sapphire"
              : "text-sapphire-deep hover:text-midnight-navy",
          )}
        >
          <span className="block font-display text-[1.65rem] font-medium leading-none tracking-[0.08em] md:text-[1.85rem]">
            ASPIRE
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex xl:gap-9"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ease-out",
                onNavy
                  ? "text-clean-ivory hover:text-aspire-sapphire"
                  : "text-sapphire-deep hover:text-midnight-navy",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+18015550100"
            className={cn(
              "inline-flex items-center gap-2 font-body text-[0.75rem] font-semibold tracking-wide transition-colors duration-300 ease-out",
              onNavy
                ? "text-clean-ivory hover:text-aspire-sapphire"
                : "text-sapphire-deep hover:text-midnight-navy",
            )}
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            <span className="sr-only xl:not-sr-only">(801) 555-0100</span>
          </a>
          <Link
            href={routes.contact}
            className="inline-flex items-center justify-center rounded-[5px] bg-polished-gold px-5 py-2.5 font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy transition-colors duration-300 ease-out hover:bg-gold-deep"
          >
            Book a Visit
          </Link>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex items-center justify-center rounded-[5px] p-2 transition-colors duration-300 ease-out lg:hidden",
            onNavy
              ? "text-clean-ivory hover:text-aspire-sapphire"
              : "text-sapphire-deep hover:text-midnight-navy",
          )}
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
          "border-t border-navy-charcoal/10 bg-white/95 backdrop-blur-xl lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 font-body text-sm font-semibold uppercase tracking-[0.14em] text-sapphire-deep transition-colors duration-300 hover:text-midnight-navy"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+18015550100"
            className="py-3 font-body text-sm font-semibold text-sapphire-deep transition-colors duration-300 hover:text-midnight-navy"
          >
            (801) 555-0100
          </a>
          <Link
            href={routes.contact}
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-[5px] bg-polished-gold px-5 py-3 font-body text-sm font-semibold uppercase tracking-[0.14em] text-midnight-navy transition-colors duration-300 hover:bg-gold-deep"
          >
            Book a Visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
