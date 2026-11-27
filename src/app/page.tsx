import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { EngineeringChallenges } from "@/components/challenges/EngineeringChallenges";
import { CurriculumSection } from "@/components/curriculum/CurriculumSection";
import { FinalCta } from "@/components/final/FinalCta";
import { HeroSection } from "@/components/hero/HeroSection";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { FinalProject } from "@/components/project/FinalProject";
import { BuildSection } from "@/components/showcase/BuildSection";
import { TechStack } from "@/components/technology/TechStack";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <BuildSection />
        <ArchitectureExplorer />
        <TechStack />
        <CurriculumSection />
        <EngineeringChallenges />
        <FinalProject />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
