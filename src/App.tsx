import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { HumanSideSection } from './components/HumanSideSection';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { NextChapterSection } from './components/NextChapterSection';
import { OperationsSection } from './components/OperationsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface">
      {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}

      <Navbar />

      <main className="min-h-screen">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <OperationsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CapabilitiesSection />
        <CredentialsSection />
        <NextChapterSection />
        <HumanSideSection />
        <ContactFooter onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
