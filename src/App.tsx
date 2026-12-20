import { useState } from 'react';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeDialog } from './components/ResumeDialog';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <Header />
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
      </main>
      <Footer />
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
