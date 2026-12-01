import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import {
  AboutSection,
  EducationAndExperienceSection,
} from './components/AboutEducationExperience';
import { ProjectsSection } from './components/ProjectsSection';
import {
  SkillsSection,
  JourneyAndHighlightsSection,
} from './components/SkillsJourneyHighlights';
import { ContactSection, Footer } from './components/ContactAndFooter';
import { CvModal } from './components/CvModal';
import { PortfolioChatbot } from './components/PortfolioChatbot';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 140;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#202033]">
      {/* Subtle Page Loading Entrance Curtain */}
      <AnimatePresence>
        {isInitialLoading && (
          <motion.div
            key="page-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white"
            aria-hidden="true"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7557F5] to-[#A78BFA] text-white font-display font-bold text-xl flex items-center justify-center shadow-lg shadow-[#7557F5]/20">
                IM
              </div>
              <div className="w-24 h-1 rounded-full bg-[#EDE8FF] overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
                  className="h-full w-1/2 bg-[#7557F5] rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar
        activeSection={activeSection}
        onOpenCv={() => setCvModalOpen(true)}
      />

      <main>
        <HeroSection
          onExploreProjects={scrollToProjects}
          onOpenCv={() => setCvModalOpen(true)}
        />
        <MarqueeRibbon />
        <AboutSection />
        <EducationAndExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <JourneyAndHighlightsSection />
        <ContactSection />
      </main>

      <Footer />

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      <PortfolioChatbot />
    </div>
  );
}
