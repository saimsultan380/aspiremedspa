import Image from "next/image";
import { Reveal } from "@/components/ui";

/**
 * Care philosophy band — copy left, illustration right.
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

      <div className="absolute inset-0 -z-10 bg-black/72" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/82 via-black/68 to-black/60"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-black/50"
        aria-hidden
      />

      <div className="mx-auto grid min-h-[22rem] max-w-7xl items-center gap-10 px-5 py-16 sm:min-h-[26rem] sm:px-6 sm:py-20 md:min-h-[28rem] md:gap-12 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-14 lg:py-28">
        <Reveal className="w-full max-w-xl text-left lg:max-w-none">
          <div className="mb-5">
            <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.2em] text-polished-gold">
              How we care
            </p>
          </div>

          <h2
            id="care-approach-heading"
            className="font-display text-[1.9rem] font-medium leading-[1.12] text-clean-ivory sm:text-[2.35rem] md:text-[clamp(2.4rem,3.4vw,2.9rem)]"
          >
            A comprehensive approach
            <span className="block italic text-clean-ivory/95">
              to your care
            </span>
          </h2>

          <p className="mt-5 font-body text-[0.98rem] leading-[1.7] text-clean-ivory/88 sm:mt-6 sm:text-body md:max-w-md lg:max-w-lg lg:text-lede">
            Your experience begins with a thorough consultation—where we listen
            carefully to your goals, review your history, and establish a clear
            baseline. At Aspire, we prioritize understanding the full picture
            before recommending treatments, so every step is considered,
            candidacy-aware, and built for natural refinement over time.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="relative mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:mx-0 lg:ml-auto lg:max-w-md">
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src="/images/how-we-care.png"
              alt="Illustration representing warm, attentive care at Aspire MedSpa"
              fill
              className="object-contain object-center"
              sizes="(max-width: 1024px) 320px, 448px"
              priority={false}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
