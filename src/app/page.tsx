import { HeroSection } from "@/components/HeroSection";
import { TrustIntroSection } from "@/components/TrustIntroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { TeamSection } from "@/components/TeamSection";
import { PatientExperienceSection } from "@/components/PatientExperienceSection";
import { TechnologySection } from "@/components/TechnologySection";
import { PatientInfoSection } from "@/components/PatientInfoSection";
import { FinalCTASection } from "@/components/FinalCTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustIntroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TeamSection />
      <PatientExperienceSection />
      <TechnologySection />
      <PatientInfoSection />
      <FinalCTASection />
    </>
  );
}
