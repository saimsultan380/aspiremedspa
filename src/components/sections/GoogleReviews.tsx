"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredReviews } from "@/lib/featured-reviews";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6500;

export function GoogleReviews() {
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();
  const total = featuredReviews.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (shouldReduceMotion || paused || hovering || total <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [shouldReduceMotion, paused, hovering, total]);

  const review = featuredReviews[index];

  return (
    <section
      className="relative isolate overflow-hidden"
      aria-labelledby={`${baseId}-heading`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        className="absolute inset-0 -z-20 bg-midnight-navy bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{ backgroundImage: "url('/images/review-bg.webp')" }}
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-black/50" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/40 to-black/55"
        aria-hidden
      />

      <h2 id={`${baseId}-heading`} className="sr-only">
        Client reviews
      </h2>

      <div className="relative mx-auto flex min-h-[26rem] max-w-7xl items-center px-12 py-20 sm:min-h-[28rem] sm:px-16 sm:py-24 md:min-h-[30rem] md:px-20 md:py-28 lg:px-24">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous review"
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[5px] text-clean-ivory/85 transition-colors duration-300 hover:text-clean-ivory sm:left-5 md:left-8"
        >
          <ChevronLeft className="h-8 w-8 md:h-9 md:w-9" strokeWidth={1.25} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next review"
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[5px] text-clean-ivory/85 transition-colors duration-300 hover:text-clean-ivory sm:right-5 md:right-8"
        >
          <ChevronRight className="h-8 w-8 md:h-9 md:w-9" strokeWidth={1.25} />
        </button>

        <div
          className="mx-auto w-full max-w-3xl text-center"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client reviews"
          aria-live="polite"
        >
          <div
            key={review.id}
            className={cn(
              !shouldReduceMotion && "animate-[fade-in-up_0.55s_cubic-bezier(0.22,1,0.36,1)]",
            )}
          >
            <p className="font-display text-[1.55rem] font-medium italic leading-[1.25] text-clean-ivory sm:text-[1.85rem] md:text-[clamp(1.9rem,2.8vw,2.35rem)]">
              “{review.quote}”
            </p>
            <p className="mx-auto mt-6 max-w-2xl font-body text-[0.98rem] leading-[1.7] text-clean-ivory/88 sm:mt-7 sm:text-body">
              {review.body}
            </p>
            <p className="mt-8 font-body text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-polished-gold sm:mt-10">
              {review.author}
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 sm:mt-12">
            <div
              className="flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Review slides"
            >
              {featuredReviews.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show review ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === index
                      ? "w-7 bg-polished-gold"
                      : "w-2 bg-clean-ivory/35 hover:bg-clean-ivory/55",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-clean-ivory/70 transition-colors hover:text-clean-ivory"
              aria-pressed={paused}
            >
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
