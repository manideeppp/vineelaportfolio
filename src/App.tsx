import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { HighlightsMarquee } from './components/ui/HighlightsMarquee';
import { AboutSection } from './components/sections/AboutSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ContactSection } from './components/sections/ContactSection';

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9F7] dark:bg-[#181115] text-[#513843] dark:text-[#F6E5E9] selection:bg-[#F6E5E9] selection:text-[#513843] transition-colors duration-300">
      <Navbar />
      <main>
        <HeroSection />
        <HighlightsMarquee />
        <div className="border-t border-[#EFD9DE] bg-[#F6E5E9]/18 dark:bg-[#21171C]/50">
          <AboutSection />
        </div>
        <div className="border-t border-[#EFD9DE]">
          <ExperienceSection />
        </div>
        <div className="border-t border-[#EFD9DE] bg-[#F6E5E9]/18 dark:bg-[#21171C]/50">
          <EducationSection />
        </div>
        <div className="border-t border-[#EFD9DE]">
          <SkillsSection />
        </div>
        <div className="border-t border-[#EFD9DE] bg-[#F6E5E9]/18 dark:bg-[#21171C]/50">
          <ProjectsSection />
        </div>
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
