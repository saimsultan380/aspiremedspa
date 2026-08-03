import { HeroVideo } from "@/components/sections/HeroVideo";
import { SiteHeader } from "@/components/sections/SiteHeader";

export function HomeHero() {
  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden bg-midnight-navy"
      aria-label="Aspire MedSpa hero"
    >
      <HeroVideo src="/hero-video.mp4" />
      <SiteHeader variant="transparent" />
      {/* Screen-reader only page title — no visible hero copy */}
      <h1 className="sr-only">Aspire MedSpa &amp; Beauty Bar</h1>
    </section>
  );
}
