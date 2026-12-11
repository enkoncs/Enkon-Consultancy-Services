import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { CONSULTATION_STANDARDS } from './data/enkonData';

const SECTION_IDS = ['hero', 'services', 'about', 'process', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedStandard, setSelectedStandard] = useState<string>(
    CONSULTATION_STANDARDS[0]
  );
  const [selectedTeamSize, setSelectedTeamSize] = useState<string>('21–50 employees');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-30% 0px -55% 0px',
          threshold: 0.05,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectStandard = useCallback(
    (standardLabel: string) => {
      setSelectedStandard(standardLabel);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleApplyEstimate = useCallback(
    (standardLabel: string, teamSizeLabel: string) => {
      setSelectedStandard(standardLabel);
      setSelectedTeamSize(teamSizeLabel);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onBookConsultation={() => scrollToSection('contact')}
          onExploreServices={() => scrollToSection('services')}
        />
        <ServicesSection onSelectStandard={handleSelectStandard} />
        <AboutSection />
        <ProcessSection onApplyEstimate={handleApplyEstimate} />
        <ContactSection
          preselectedStandard={selectedStandard}
          preselectedTeamSize={selectedTeamSize}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
