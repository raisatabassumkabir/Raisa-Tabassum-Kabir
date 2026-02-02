import { Hero } from "@/components/hero";
import { TechStack } from "@/components/tech-stack";
import { AboutSection } from "@/components/about-section";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ProjectsSection } from "@/components/projects-section";

import { ContactSection } from "@/components/contact-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechStack />
      <AboutSection />
      <ExperienceTimeline />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
