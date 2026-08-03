import Link from "next/link";
import { Reveal } from "@/components/ui";
import { routes } from "@/lib/routes";

/**
 * Site-wide conversion band — sits above the footer.
 * Navy field: gold primary + white outline secondary (Brand §5).
 */
export function FinalCta() {
  return (
    <section
      className="relative isolate overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      <div
        className="absolute inset-0 -z-20 bg-black bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{
          backgroundImage: "url('/images/care-approach-bg.jpg')",
        }}
        aria-hidden
      />
      {/* Pure black overlay — no blue/navy cast */}
      <div className="absolute inset-0 -z-10 bg-black/75" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/72 to-black/85"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-transparent to-black/45"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[18rem] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center sm:min-h-[20rem] sm:px-6 sm:py-20 md:min-h-[22rem] md:px-10 md:py-24 lg:px-14">
        <Reveal className="w-full max-w-2xl">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-polished-gold/80" aria-hidden />
            <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.2em] text-polished-gold">
              Begin with a conversation
            </p>
            <span className="h-px w-8 bg-polished-gold/80" aria-hidden />
          </div>

          <h2
            id="final-cta-heading"
            className="font-display text-[2rem] font-medium leading-[1.12] text-clean-ivory sm:text-[2.45rem] md:text-[clamp(2.5rem,3.6vw,3rem)]"
          >
            Ready for care that
            <span className="block italic text-clean-ivory/95">
              still looks like you?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg font-body text-[0.98rem] leading-[1.7] text-clean-ivory/85 sm:text-body">
            Book a thoughtful consult at Aspire. We’ll map your goals, review
            candidacy where it matters, and outline a plan you can trust—at your
            pace.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={routes.contact}
              className="inline-flex items-center justify-center rounded-[5px] bg-polished-gold px-8 py-3.5 font-body text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy transition-colors duration-300 ease-out hover:bg-polished-gold/90"
            >
              Book a Visit
            </Link>
            <Link
              href={routes.services}
              className="inline-flex items-center justify-center rounded-[5px] border border-clean-ivory/70 px-8 py-3.5 font-body text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-clean-ivory transition-colors duration-300 ease-out hover:bg-clean-ivory hover:text-midnight-navy"
            >
              Explore Services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
