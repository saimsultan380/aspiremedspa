import { HomeHero } from "@/components/sections/HomeHero";
import { IntroSpace } from "@/components/sections/IntroSpace";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CareApproach } from "@/components/sections/CareApproach";
import { MeetProviders } from "@/components/sections/MeetProviders";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { FeaturedSpecialties } from "@/components/sections/FeaturedSpecialties";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <IntroSpace />
      <ServicesSection />
      <CareApproach />
      <MeetProviders />
      <GoogleReviews />
      <FeaturedSpecialties />
    </main>
  );
}
