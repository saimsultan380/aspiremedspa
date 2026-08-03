import { HeroVideo } from "@/components/sections/HeroVideo";

export function HomeHero() {
  return (
    <section
      className="relative min-h-[70svh] w-full overflow-hidden bg-midnight-navy md:min-h-[100svh]"
      aria-label="Aspire MedSpa hero"
    >
      <HeroVideo src="/hero-video.mp4" />
      {/* Soft wash — slight depth without dulling the video */}
      <div
        className="pointer-events-none absolute inset-0 bg-black/15"
        aria-hidden
      />
      {/* Screen-reader only page title — no visible hero copy */}
      <h1 className="sr-only">Aspire MedSpa &amp; Beauty Bar</h1>
    </section>
  );
}
