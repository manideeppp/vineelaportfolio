import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { ContactSection } from './components/sections/ContactSection';

const GlobalUniverse = lazy(() =>
  import('./components/canvas/GlobalUniverse').then((m) => ({ default: m.GlobalUniverse }))
);

function App() {
  return (
    <div className="relative min-h-screen text-[#795563] selection:bg-[#F4C8D5] selection:text-[#4E353F]">
      {/* Persistent 4D Three.js Universe */}
      <Suspense fallback={null}>
        <GlobalUniverse />
      </Suspense>

      {/* Floating Glassmorphism Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <LeadershipSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
