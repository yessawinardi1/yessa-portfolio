import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { EducationAchievementsSection } from "@/components/EducationAchievementsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { PageMotion } from "@/components/PageMotion";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen overflow-x-clip">
        <PageMotion />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationAchievementsSection />
        </main>
        <ContactSection />
      </div>
    </LanguageProvider>
  );
}
