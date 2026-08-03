"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { providerGroups, type ProviderProfile } from "@/lib/providers";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

function ProviderCard({
  provider,
}: {
  provider: ProviderProfile;
}) {
  const href = provider.slug
    ? routes.provider(provider.slug)
    : routes.providers;

  return (
    <Link
      href={href}
      className={cn(
        "group relative isolate block h-[16.5rem] w-full overflow-hidden rounded-[5px] bg-midnight-navy outline-none transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[18rem] lg:h-[19.5rem]",
        "focus-visible:ring-2 focus-visible:ring-polished-gold focus-visible:ring-offset-2 focus-visible:ring-offset-clean-ivory",
        "hover:-translate-y-1",
      )}
    >
      <Image
        src={provider.image}
        alt={`${provider.name}, ${provider.role}`}
        fill
        className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-polished-gold transition-transform duration-500 ease-out group-hover:scale-x-100"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-navy via-midnight-navy/20 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(46,94,153,0.25) 0%, transparent 45%)",
        }}
        aria-hidden
      />

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="font-display text-[1.1rem] font-medium leading-tight text-clean-ivory sm:text-[1.2rem]">
            {provider.name}
          </p>
          <p className="mt-1 font-body text-[0.72rem] leading-snug text-cool-gray sm:text-[0.78rem]">
            {provider.role}
          </p>
          {!provider.bookable && provider.slug === "dr-de-souza" && (
            <p className="mt-1.5 font-body text-[0.65rem] uppercase tracking-[0.14em] text-polished-gold/90">
              Credentials &amp; overview
            </p>
          )}
        </div>
        <span
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-clean-ivory/35 text-clean-ivory transition-colors duration-300 group-hover:border-polished-gold group-hover:bg-polished-gold group-hover:text-midnight-navy"
          aria-hidden
        >
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}

export function MeetProviders() {
  const [activeId, setActiveId] = useState(providerGroups[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  const active =
    providerGroups.find((g) => g.id === activeId) ?? providerGroups[0];

  const selectTab = useCallback(
    (id: string, scrollMobile: boolean) => {
      setActiveId(id);
      if (!scrollMobile) return;
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    },
    [shouldReduceMotion],
  );

  return (
    <section
      className="relative overflow-hidden bg-white py-16 md:py-24 lg:py-28"
      aria-labelledby={`${baseId}-heading`}
    >
      {/* Soft brand atmosphere — not flat white like the reference */}
      <div
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-aspire-sapphire/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-polished-gold/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="mx-auto max-w-2xl text-center md:mx-0 md:max-w-xl md:text-left">
          <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.2em] text-sapphire-deep">
            The people behind the method
          </p>
          <h2
            id={`${baseId}-heading`}
            className="mt-3 font-display text-[2.1rem] font-medium leading-[1.1] text-navy-charcoal sm:text-[2.5rem] md:text-[clamp(2.6rem,3.8vw,3.15rem)]"
          >
            Meet your{" "}
            <em className="font-medium not-italic text-aspire-sapphire md:italic">
              Providers
            </em>
          </h2>
          <p className="mt-4 font-body text-body text-cool-gray-deep md:max-w-md">
            Each group below is its own roster—expertise matched to the care you
            need, never a one-size team collage.
          </p>
        </div>

        {/* Full-width tab row */}
        <div
          role="tablist"
          aria-label="Provider groups"
          className="mt-10 grid w-full grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3 md:mt-12"
        >
          {providerGroups.map((group) => {
            const selected = group.id === activeId;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${group.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  const isMobile =
                    typeof window !== "undefined" &&
                    window.matchMedia("(max-width: 767px)").matches;
                  selectTab(group.id, isMobile);
                }}
                className={cn(
                  "w-full rounded-[5px] border border-polished-gold px-3 py-3.5 text-center font-body text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-out sm:text-[0.72rem] md:py-4 md:text-[0.78rem] md:tracking-[0.16em]",
                  selected
                    ? "bg-midnight-navy text-clean-ivory border-midnight-navy"
                    : "bg-white text-navy-charcoal hover:bg-aspire-sand/60",
                )}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        <div
          ref={panelRef}
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="scroll-mt-24 pt-8 md:scroll-mt-10 md:pt-12"
        >
          <div className="mb-6 flex flex-col gap-2 border-l-2 border-polished-gold pl-4 sm:mb-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl font-body text-[0.95rem] leading-relaxed text-cool-gray-deep sm:text-body">
              {active.description}
            </p>
            <p className="font-body text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sapphire-deep">
              {active.providers.length}{" "}
              {active.providers.length === 1 ? "provider" : "providers"}
            </p>
          </div>

          {/* Compact grid: up to 3 across on large screens */}
          <div
            key={active.id}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3 lg:gap-4"
          >
            {active.providers.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
