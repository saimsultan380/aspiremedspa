"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import {
  googleReviews,
  type GoogleReview,
} from "@/lib/reviews";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5500;

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09A6.97 6.97 0 0 1 5.48 12c0-.73.13-1.43.36-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
    </svg>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4 sm:h-[1.1rem] sm:w-[1.1rem]",
            i < rating
              ? "fill-[#FABB05] text-[#FABB05]"
              : "fill-navy-charcoal/10 text-navy-charcoal/10",
          )}
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

function InitialsAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const palette = [
    "bg-[#4285F4]",
    "bg-[#EA4335]",
    "bg-[#FBBC05] text-midnight-navy",
    "bg-[#34A853]",
    "bg-aspire-sapphire",
  ];
  const color =
    palette[
      name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length
    ];

  return (
    <span
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-body text-sm font-semibold text-white shadow-sm",
        color,
      )}
      aria-hidden
    >
      {initials}
    </span>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="flex h-full flex-col rounded-[5px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(60,64,67,0.08),0_2px_8px_rgba(60,64,67,0.06)] sm:p-6">
      <div className="flex items-start gap-3">
        <InitialsAvatar name={review.author} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="truncate font-body text-[0.95rem] font-semibold text-navy-charcoal sm:text-body">
                {review.author}
              </h3>
              <p className="mt-0.5 font-body text-[0.78rem] text-cool-gray-deep">
                {review.timeAgo}
              </p>
            </div>
            <GoogleMark className="mt-0.5 h-5 w-5 shrink-0" />
          </div>
          <div className="mt-2.5">
            <StarRow rating={review.rating} />
          </div>
        </div>
      </div>

      <p className="mt-4 flex-1 font-body text-[0.95rem] leading-[1.65] text-cool-gray-deep sm:text-body">
        {review.text}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-navy-charcoal/8 pt-4">
        {review.context ? (
          <span className="font-body text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-sapphire-deep">
            {review.context}
          </span>
        ) : (
          <span />
        )}
        <span className="inline-flex items-center gap-1.5 font-body text-[0.75rem] text-cool-gray-deep">
          <GoogleMark className="h-3.5 w-3.5" />
          Posted on Google
        </span>
      </div>
    </article>
  );
}

function usePerView() {
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const mqMd = window.matchMedia("(min-width: 768px)");
    const mqLg = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      // Mobile: 1 · tablet: 2 · desktop: 3
      if (mqLg.matches) setPerView(3);
      else if (mqMd.matches) setPerView(2);
      else setPerView(1);
    };

    update();
    mqMd.addEventListener("change", update);
    mqLg.addEventListener("change", update);
    return () => {
      mqMd.removeEventListener("change", update);
      mqLg.removeEventListener("change", update);
    };
  }, []);

  return perView;
}

export function GoogleReviews() {
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();
  const perView = usePerView();
  const total = googleReviews.length;
  const maxIndex = Math.max(0, total - perView);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);

  // Keep index valid when breakpoint changes
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % (maxIndex + 1)) + (maxIndex + 1)) % (maxIndex + 1));
    },
    [maxIndex],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Autoplay
  useEffect(() => {
    if (shouldReduceMotion || paused || isHovering || maxIndex === 0) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, AUTOPLAY_MS);

    return () => window.clearInterval(id);
  }, [shouldReduceMotion, paused, isHovering, maxIndex]);

  // Keyboard when region focused
  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };

    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const pageCount = maxIndex + 1;
  const progress = pageCount <= 1 ? 1 : (index + 1) / pageCount;

  return (
    <section
      className="relative overflow-hidden bg-white py-16 md:py-24 lg:py-28"
      aria-labelledby={`${baseId}-heading`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-charcoal/10 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 top-24 h-64 w-64 rounded-full bg-[#4285F4]/[0.06] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-polished-gold/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Header — title left, intro right */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-xl shrink-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy-charcoal/10 bg-clean-ivory px-3 py-1.5">
              <GoogleMark className="h-4 w-4" />
              <span className="font-body text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-cool-gray-deep">
                Google reviews
              </span>
            </div>
            <h2
              id={`${baseId}-heading`}
              className="mt-4 font-display text-[2rem] font-medium leading-[1.12] text-navy-charcoal sm:text-[2.4rem] md:text-[clamp(2.4rem,3.5vw,2.9rem)]"
            >
              What clients share
              <span className="block italic text-aspire-sapphire">
                after a visit
              </span>
            </h2>
          </div>

          <p className="max-w-md font-body text-body text-cool-gray-deep md:pb-1 md:text-right lg:max-w-sm">
            Real feedback style, gathered from patient experiences—transparent,
            thoughtful, and easy to trust.
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={regionRef}
          className="mt-10 outline-none md:mt-14"
          role="region"
          aria-roledescription="carousel"
          aria-label="Google reviews"
          tabIndex={0}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onFocus={() => setIsHovering(true)}
          onBlur={() => setIsHovering(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(calc(-${index} * (100% / ${perView})))`,
              }}
            >
              {googleReviews.map((review) => (
                <div
                  key={review.id}
                  className="box-border shrink-0 px-1.5 sm:px-2.5"
                  style={{ width: `${100 / perView}%` }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Review by ${review.author}`}
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <NavButton onClick={prev} label="Previous reviews">
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </NavButton>
              <NavButton onClick={next} label="Next reviews">
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </NavButton>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="ml-1 font-body text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-sapphire-deep transition-colors hover:text-midnight-navy"
                aria-pressed={paused}
              >
                {paused ? "Play" : "Pause"}
              </button>
            </div>

            {/* Progress + dots */}
            <div className="flex flex-1 flex-col gap-3 sm:max-w-md sm:items-end">
              <div
                className="h-0.5 w-full overflow-hidden bg-navy-charcoal/10 sm:max-w-xs"
                aria-hidden
              >
                <div
                  className="h-full bg-polished-gold transition-[width] duration-500 ease-out"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Review slides"
              >
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === index
                        ? "w-7 bg-midnight-navy"
                        : "w-2 bg-navy-charcoal/20 hover:bg-navy-charcoal/35",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 font-body text-caption text-cool-gray-deep">
            Reviews are illustrative sample content until live Google Business
            reviews are connected. Individual experiences vary.
          </p>
        </div>
      </div>
    </section>
  );
}

function NavButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-[5px] border border-navy-charcoal/15 bg-white text-navy-charcoal transition-colors duration-300 hover:border-midnight-navy hover:bg-midnight-navy hover:text-clean-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-polished-gold"
    >
      {children}
    </button>
  );
}
