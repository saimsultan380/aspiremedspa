import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui";
import { routes } from "@/lib/routes";

/**
 * Homepage intro — dual-image space section with Aspire brand copy.
 */
export function IntroSpace() {
  return (
    <section
      className="bg-white py-14 md:py-24 lg:py-32"
      aria-labelledby="intro-space-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 md:gap-14 md:px-10 lg:grid-cols-2 lg:gap-16 lg:px-14 xl:gap-20">
        {/* Image composition — smaller footprint on mobile */}
        <Reveal className="relative mx-auto w-full max-w-[17.5rem] pb-8 sm:max-w-[20rem] md:max-w-md md:pb-10 lg:mx-0 lg:max-w-none lg:pb-6">
          <div className="relative aspect-[4/5] w-[86%] overflow-hidden rounded-[5px] bg-aspire-sand sm:w-[85%]">
            <Image
              src="/about-img-1.jpg"
              alt="Aspire MedSpa interior space"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 360px, 42vw"
              priority={false}
            />
          </div>

          <div className="absolute bottom-0 right-0 w-[52%] translate-y-[4%] sm:w-[54%] md:translate-y-[6%]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[5px] bg-aspire-sand">
              <Image
                src="/images/about-inset.jpg"
                alt="Skincare treatment preparation at Aspire MedSpa"
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 140px, (max-width: 1024px) 200px, 24vw"
                // Bust browser/.next optimizer cache after image replace
                key="about-inset-v2"
              />
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-midnight-navy/50 to-transparent sm:w-14"
                aria-hidden
              />
              <span className="absolute bottom-4 left-2 z-10 font-body text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-clean-ivory [writing-mode:vertical-rl] rotate-180 sm:bottom-6 sm:left-3 sm:text-[0.62rem] md:bottom-8 md:left-4 md:text-[0.68rem] md:tracking-[0.26em]">
                Beauty in every shade
              </span>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={0.12} className="text-center lg:pl-2 lg:text-left">
          <p className="font-body text-eyebrow font-semibold uppercase tracking-[0.18em] text-sapphire-deep">
            A refined clinical space
          </p>

          <h2
            id="intro-space-heading"
            className="mt-3 font-display text-[1.85rem] font-medium leading-[1.15] text-navy-charcoal sm:mt-4 sm:text-[2.15rem] md:text-section md:text-[clamp(2.25rem,3.5vw,2.75rem)]"
          >
            Aspire MedSpa
          </h2>

          <div className="mx-auto mt-5 max-w-lg space-y-3.5 font-body text-[0.95rem] leading-[1.65] text-cool-gray-deep sm:mt-6 sm:space-y-4 sm:text-body lg:mx-0">
            <p>
              At Aspire, aesthetic care is never one-size-fits-all. Our MedSpa
              and Beauty Bar are designed for people of every skin tone and
              stage of life—where expert assessment meets a calm, welcoming
              environment.
            </p>
            <p>
              From thoughtful facials and injectables to laser, skin programs,
              bridal, and wellness support, every recommendation is measured
              against your history, goals, and candidacy—not trends. Nothing
              rushed. Nothing exaggerated.
            </p>
            <p className="hidden sm:block">
              The La Maestra Method guides how our providers listen, educate,
              and treat: natural refinement you can feel confident living in,
              delivered with clinical discipline and genuine care.
            </p>
            <p>
              When you are ready, step into a space built for trust—then let us
              help you look like the most rested, radiant version of yourself.
            </p>
          </div>

          <Link
            href={routes.contact}
            className="mt-7 inline-flex items-center justify-center rounded-[5px] border border-polished-gold px-7 py-3 font-body text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-navy-charcoal transition-colors duration-300 ease-out hover:bg-polished-gold hover:text-midnight-navy sm:mt-9 sm:px-8 sm:py-3.5 sm:text-[0.7rem]"
          >
            Book Now
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
