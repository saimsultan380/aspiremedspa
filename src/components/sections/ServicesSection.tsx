"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { routes } from "@/lib/routes";
import { serviceCategories } from "@/lib/services";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  const active =
    serviceCategories.find((c) => c.id === activeId) ?? serviceCategories[0];

  const selectCategory = useCallback(
    (id: string, scrollToPanel: boolean) => {
      setActiveId(id);

      if (!scrollToPanel) return;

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
      className="bg-clean-ivory py-14 md:py-24 lg:py-28"
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Mobile: wrap + center so the 5th tab sits mid-row; md+: full 5-col row */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex w-full flex-wrap justify-center gap-2 md:grid md:grid-cols-5 md:gap-3"
        >
          {serviceCategories.map((cat) => {
            const selected = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${cat.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  const isMobile =
                    typeof window !== "undefined" &&
                    window.matchMedia("(max-width: 767px)").matches;
                  selectCategory(cat.id, isMobile);
                }}
                className={cn(
                  "rounded-[5px] border border-polished-gold px-2 py-3.5 text-center font-body text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-out sm:py-4 sm:text-[0.78rem] sm:tracking-[0.16em] md:w-full md:text-[0.8rem] lg:py-[1.15rem] lg:text-[0.85rem]",
                  "w-[calc(50%-0.25rem)] sm:w-[calc((100%-1rem)/3)]",
                  selected
                    ? "border-polished-gold bg-polished-gold text-midnight-navy"
                    : "bg-clean-ivory text-sapphire-deep hover:bg-aspire-sand/70 hover:text-midnight-navy",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Panel: services only + image */}
        <div
          ref={panelRef}
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="scroll-mt-24 pt-10 md:scroll-mt-8 md:pt-14"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
            <div className="min-w-0">
              <h2
                id={`${baseId}-heading`}
                className="font-display text-[2rem] font-medium leading-[1.12] text-sapphire-deep sm:text-[2.35rem] md:text-section md:text-[clamp(2.4rem,3.6vw,2.85rem)]"
              >
                {active.title}
              </h2>

              <ul className="mt-6 border-t border-navy-charcoal/12 sm:mt-8">
                {active.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={routes.service(service.slug)}
                      className="group flex items-center justify-between gap-4 border-b border-navy-charcoal/12 py-4 font-display text-[1.15rem] leading-snug tracking-wide text-navy-charcoal transition-colors duration-300 ease-out hover:text-sapphire-deep sm:py-5 sm:text-[1.3rem] md:text-[1.4rem]"
                    >
                      <span>{service.name}</span>
                      <span
                        className="shrink-0 font-body text-base text-navy-charcoal/45 transition-colors duration-300 group-hover:text-sapphire-deep sm:text-lg"
                        aria-hidden
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={routes.contact}
                className="mt-9 inline-flex items-center justify-center rounded-[5px] bg-polished-gold px-8 py-3.5 font-body text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-midnight-navy transition-colors duration-300 ease-out hover:bg-gold-deep sm:mt-10 sm:text-[0.8rem]"
              >
                Book Now
              </Link>
            </div>

            <div className="mx-auto w-full max-w-[15.5rem] sm:max-w-[17.5rem] md:max-w-sm lg:mx-0 lg:max-w-none">
              <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden rounded-[5px] bg-aspire-sand">
                <Image
                  key={active.image + active.id}
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 272px, (max-width: 1024px) 384px, 42vw"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-midnight-navy/45 to-transparent sm:w-16"
                  aria-hidden
                />
                <span className="absolute bottom-5 right-3 z-10 font-body text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-clean-ivory [writing-mode:vertical-rl] sm:bottom-7 sm:right-4 sm:text-[0.65rem] md:tracking-[0.26em]">
                  {active.verticalLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
