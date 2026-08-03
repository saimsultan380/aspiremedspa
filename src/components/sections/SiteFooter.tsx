import type { ReactNode } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { routes } from "@/lib/routes";

const quickLinks = [
  { href: routes.services, label: "Services" },
  { href: routes.providers, label: "Providers" },
  { href: routes.beautyInEveryShade, label: "Beauty in Every Shade" },
  { href: routes.about, label: "About" },
  { href: routes.contact, label: "Contact" },
] as const;

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-navy-charcoal/8 bg-clean-ivory text-navy-charcoal">
      {/* Soft full-word watermark (kept very light) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none text-center font-display text-[min(22vw,11rem)] font-medium leading-none tracking-[0.2em] text-midnight-navy/[0.025]"
        aria-hidden
      >
        ASPIRE
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 sm:px-6 md:px-10 md:pt-20 lg:px-14 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Contact + newsletter */}
          <div className="lg:col-span-4">
            <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.18em] text-sapphire-deep">
              Connect
            </p>
            <ul className="mt-5 space-y-3.5 font-body text-body text-cool-gray-deep">
              <li>
                <a
                  href="tel:+18015550100"
                  className="inline-flex items-start gap-2.5 transition-colors duration-300 hover:text-sapphire-deep"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-polished-gold"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  (801) 555-0100
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@aspiremedspa.com"
                  className="inline-flex items-start gap-2.5 transition-colors duration-300 hover:text-sapphire-deep"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-polished-gold"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  hello@aspiremedspa.com
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-polished-gold"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span>
                  100 Beauty Lane, Suite 200
                  <br />
                  Your City, ST 84000
                </span>
              </li>
            </ul>

            <div className="mt-10 border-t border-navy-charcoal/10 pt-8">
              <p className="font-display text-card-h font-medium text-navy-charcoal">
                Stay close to Aspire
              </p>
              <p className="mt-2 max-w-sm font-body text-[0.95rem] leading-relaxed text-cool-gray-deep">
                Occasional notes on skin health, seasonal care, and clinic
                updates—never noise.
              </p>
              <form
                className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch"
                action="#"
                method="post"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email address"
                  className="min-w-0 flex-1 rounded-[5px] border border-navy-charcoal/15 bg-white px-4 py-3 font-body text-[0.95rem] text-navy-charcoal placeholder:text-cool-gray-deep/70 focus:border-sapphire-deep focus:outline-none focus:ring-1 focus:ring-sapphire-deep"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-[5px] bg-polished-gold px-6 py-3 font-body text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy transition-colors duration-300 hover:bg-polished-gold/90"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Brand center */}
          <div className="text-center lg:col-span-4 lg:px-4">
            <Link
              href={routes.home}
              className="inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-polished-gold"
            >
              <span className="block font-display text-[1.85rem] font-medium tracking-[0.08em] text-navy-charcoal sm:text-[2rem]">
                ASPIRE
              </span>
              <span className="mt-1 block font-body text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-sapphire-deep">
                MedSpa &amp; Beauty Bar
              </span>
            </Link>
            <p className="mx-auto mt-6 max-w-sm font-body text-body leading-relaxed text-cool-gray-deep">
              Refined medical aesthetics and beauty bar care for every shade of
              skin—guided by the La Maestra Method, rooted in education, trust,
              and natural results. Individual results vary.
            </p>
          </div>

          {/* Hours + social */}
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.18em] text-sapphire-deep">
              Hours
            </p>
            <dl className="mt-5 space-y-3 font-body text-body text-cool-gray-deep">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 lg:justify-end">
                <dt className="text-navy-charcoal">Mon – Fri</dt>
                <dd>9:00 AM – 6:00 PM</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 lg:justify-end">
                <dt className="text-navy-charcoal">Saturday</dt>
                <dd>10:00 AM – 4:00 PM</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 lg:justify-end">
                <dt className="text-navy-charcoal">Sunday</dt>
                <dd>Closed</dd>
              </div>
            </dl>

            <div className="mt-10 border-t border-navy-charcoal/10 pt-8">
              <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.18em] text-sapphire-deep">
                Follow
              </p>
              <div className="mt-4 flex gap-3 lg:justify-end">
                <SocialLink href="https://instagram.com" label="Instagram">
                  <InstagramIcon />
                </SocialLink>
                <SocialLink href="https://facebook.com" label="Facebook">
                  <FacebookIcon />
                </SocialLink>
                <SocialLink href="https://tiktok.com" label="TikTok">
                  <TikTokIcon />
                </SocialLink>
              </div>
              <Link
                href={routes.contact}
                className="mt-8 inline-flex rounded-[5px] border border-polished-gold px-6 py-3 font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy-charcoal transition-colors duration-300 hover:bg-polished-gold hover:text-midnight-navy lg:ml-auto"
              >
                Book a Visit
              </Link>
            </div>
          </div>
        </div>

        {/* Main nav — full row above copyright bar */}
        <nav
          className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-navy-charcoal/10 pt-8 sm:mt-16 sm:gap-x-8"
          aria-label="Footer"
        >
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy-charcoal transition-colors duration-300 hover:text-sapphire-deep"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Sub-footer */}
        <div className="mt-8 border-t border-navy-charcoal/10 bg-aspire-sand/40 py-6">
          <div className="-mx-5 flex flex-col gap-5 px-5 sm:-mx-6 sm:px-6 md:mx-0 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-4 md:px-0">
            <div className="flex flex-col gap-2 font-body text-[0.78rem] text-cool-gray-deep sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <span className="text-navy-charcoal">
                {year} © Aspire MedSpa &amp; Beauty Bar
              </span>
              <span className="hidden text-navy-charcoal/25 sm:inline" aria-hidden>
                |
              </span>
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                {legalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors duration-300 hover:text-sapphire-deep"
                  >
                    {link.label}
                  </Link>
                ))}
              </span>
            </div>

            <p className="flex items-center gap-1.5 font-body text-[0.78rem] text-navy-charcoal">
              <span className="text-polished-gold" aria-hidden>
                ★★★★★
              </span>
              <span>5.0 · 400+ reviews</span>
            </p>

            <p className="font-body text-[0.78rem] text-cool-gray-deep md:text-right">
              Site Designed &amp; Maintained By:{" "}
              <a
                href="https://7gen.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-charcoal transition-colors duration-300 hover:text-sapphire-deep"
              >
                7gen Marketing Agency
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-polished-gold/70 text-polished-gold transition-colors duration-300 hover:bg-polished-gold hover:text-midnight-navy"
    >
      {children}
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
      aria-hidden
    >
      <path d="M14 8h3V4h-3c-2.76 0-5 2.24-5 5v3H6v4h3v8h4v-8h3.1l.9-4H13V9c0-.55.45-1 1-1z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
      aria-hidden
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.8a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15Z" />
    </svg>
  );
}
