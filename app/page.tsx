import { AboutSection } from "@/components/about-section";
import { AchievementsSection } from "@/components/achievements-section";
import { AmbientEffects } from "@/components/ambient-effects";
import { ArchitectureSection } from "@/components/architecture-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { LenisProvider } from "@/components/lenis-provider";
import { ProjectsSection } from "@/components/projects-section";
import { SiteNav } from "@/components/site-nav";
import { SkillsSection } from "@/components/skills-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { siteConfig } from "@/constants/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.title,
  worksFor: {
    "@type": "Organization",
    name: siteConfig.company,
  },
  email: siteConfig.email,
  url: siteConfig.url,
  sameAs: [siteConfig.linkedin],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux Toolkit",
    "Node.js",
    "PostgreSQL",
    "AWS",
    "GCP",
    "TailwindCSS",
    "Micro Frontends",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LenisProvider />
      <AmbientEffects />
      <SiteNav />
      <main className="relative overflow-hidden">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ArchitectureSection />
        <ProjectsSection />
        <AchievementsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
    </>
  );
}
