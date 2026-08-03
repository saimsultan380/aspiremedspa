import { Reveal } from "@/components/ui";

/**
 * Care philosophy band — photo background with a light dark overlay.
 */
export function CareApproach() {
  return (
    <section
      className="relative isolate overflow-hidden"
      aria-labelledby="care-approach-heading"
    >
      <div
        className="absolute inset-0 -z-20 bg-midnight-navy bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{
          backgroundImage: "url('/images/care-approach-bg.jpg')",
        }}
        aria-hidden
      />

      {/* Soft dark wash — keeps ivory type readable without heavy navy cast */}
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/30 to-black/45"
        aria-hidden
      />

      <div className="mx-auto flex min-h-[20rem] max-w-7xl items-center justify-center px-5 py-16 sm:min-h-[24rem] sm:px-6 sm:py-20 md:min-h-[26rem] md:px-10 md:py-24 lg:px-14 lg:py-28">
        <Reveal className="w-full max-w-2xl text-center">
          <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.2em] text-polished-gold">
            How we care
          </p>

          <h2
            id="care-approach-heading"
            className="mt-4 font-display text-[1.9rem] font-medium leading-[1.12] text-clean-ivory sm:text-[2.35rem] md:text-[clamp(2.4rem,3.4vw,2.9rem)]"
          >
            A comprehensive approach
            <span className="block italic text-clean-ivory/95">
              to your care
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-body text-[0.98rem] leading-[1.7] text-clean-ivory/90 sm:mt-6 sm:text-body lg:text-lede">
            Your experience begins with a thorough consultation—where we listen
            carefully to your goals, review your history, and establish a clear
            baseline. At Aspire, we prioritize understanding the full picture
            before recommending treatments, so every step is considered,
            candidacy-aware, and built for natural refinement over time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
