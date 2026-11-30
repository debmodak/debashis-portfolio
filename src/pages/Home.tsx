import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ResearchSection } from '../components/sections/ResearchSection';
import { EducationSection } from '../components/sections/EducationSection';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { GitHubSection } from '../components/sections/GitHubSection';
import { ContactSection } from '../components/sections/ContactSection';

interface HomeProps {
  onOpenResume: () => void;
}

export function Home({ onOpenResume }: HomeProps) {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Debashis Modak | Software Engineer & Generative AI Developer';
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <>
      <HeroSection onOpenResume={onOpenResume} />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <ResearchSection />
      <EducationSection />
      <CertificationsSection />
      <GitHubSection />
      <ContactSection />
    </>
  );
}
