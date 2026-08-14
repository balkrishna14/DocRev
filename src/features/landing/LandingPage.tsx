import { AiAssistantTeaser } from "@/features/landing/AiAssistantTeaser";
import {
  FeaturedDoctors,
  LandingCta,
  PatientStories,
  SpecialtyGrid,
} from "@/features/landing/DiscoverySections";
import { LandingHero } from "@/features/landing/LandingHero";
import { TrustReasons } from "@/features/landing/TrustReasons";

export function LandingPage() {
  return (
    <main>
      <LandingHero />
      <TrustReasons />
      <AiAssistantTeaser />
      <SpecialtyGrid />
      <FeaturedDoctors />
      <PatientStories />
      <LandingCta />
    </main>
  );
}
