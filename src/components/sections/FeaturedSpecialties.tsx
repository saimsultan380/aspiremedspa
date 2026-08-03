import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui";
import { routes } from "@/lib/routes";

const specialties = [
  {
    id: "injectables",
    title: "Injectables",
    description:
      "Measured, natural refinement—proportion and balance first. From soft neuromodulators to carefully placed fillers, every unit is considered for your face, not a trend.",
    href: routes.service("dermal-fillers"),
    image: "/images/featured-injectables.jpg",
    imageAlt: "Aesthetic injectable care in a clinical setting",
  },
  {
    id: "laser",
    title: "Laser & Skin",
    description:
      "Tone, texture, and clarity supported with candidacy-aware planning. We review skin type and goals before benefits—so every laser path is informed and intentional.",
    href: routes.service("coolpeel-laser"),
    image: "/images/featured-laser.jpg",
    imageAlt: "Advanced skin and laser treatment",
  },
  {
    id: "wellness",
    title: "Beauty in Every Shade",
    description:
      "Care built for real skin diversity—from restorative facials to wellness that supports how you feel. Education, trust, and comfort at every step of the plan.",
    href: routes.beautyInEveryShade,
    image: "/images/featured-wellness.jpg",
    imageAlt: "Inclusive, shade-aware beauty and wellness care",
  },
] as const;

/**
 * Featured specialty cards — below reviews; white field, photo cards with ghost CTAs.
 */
export function FeaturedSpecialties() {
  return (
    <section
      className="bg-clean-ivory py-16 md:py-24 lg:py-28"
      aria-labelledby="featured-specialties-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal className="max-w-xl">
          <h2
            id="featured-specialties-heading"
            className="font-display text-[2rem] font-medium leading-[1.12] text-navy-charcoal sm:text-[2.4rem] md:text-[clamp(2.4rem,3.5vw,2.9rem)]"
          >
            Featured services
            <span className="mt-1 block italic text-aspire-sapphire">
              across specialties
            </span>
          </h2>
          <p className="mt-4 font-body text-body text-cool-gray-deep">
            Signature pathways from the Aspire MedSpa &amp; Beauty Bar—choose a
            focus, then book a consult tailored to you.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {specialties.map((item, i) => (
            <Reveal
              key={item.id}
              delay={0.08 * i}
              className={
                i === 1
                  ? "md:col-span-2 lg:col-span-1 lg:mt-10"
                  : i === 0
                    ? "lg:mt-0"
                    : "lg:mt-5"
              }
            >
              <article className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[5px] sm:min-h-[28rem] lg:min-h-[30rem]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30"
                  aria-hidden
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(13,36,64,0.15) 0%, rgba(0,0,0,0.55) 100%)",
                  }}
                  aria-hidden
                />

                <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-10 text-center sm:px-8 sm:py-12">
                  <h3 className="font-display text-[1.65rem] font-medium italic leading-tight text-clean-ivory sm:text-[1.85rem] md:text-[2rem]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-xs font-body text-[0.95rem] leading-[1.65] text-clean-ivory/88 sm:text-body">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-8 inline-flex items-center justify-center rounded-[5px] border border-clean-ivory/85 px-7 py-3 font-body text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-clean-ivory transition-colors duration-300 ease-out hover:bg-clean-ivory hover:text-midnight-navy sm:mt-10 sm:px-8"
                  >
                    Book Now
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center sm:mt-12">
          <Link
            href={routes.services}
            className="inline-flex items-center justify-center rounded-[5px] bg-polished-gold px-8 py-3.5 font-body text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy transition-colors duration-300 ease-out hover:bg-gold-deep"
          >
            View All Services
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
