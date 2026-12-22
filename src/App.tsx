import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { CONSULTATION_STANDARDS } from './data/enkonData';

const HOME_SECTION_IDS = ['hero', 'services', 'about', 'process', 'contact'] as const;

export default function App() {
  const [showBlog, setShowBlog] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.hash === '#blog'
  );
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedStandard, setSelectedStandard] = useState<string>(
    CONSULTATION_STANDARDS[0]
  );
  const [selectedTeamSize, setSelectedTeamSize] = useState<string>('21–50 employees');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#blog') {
        setShowBlog(true);
        setActiveSection('blog');
      } else {
        setShowBlog(false);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (showBlog) {
      setActiveSection('blog');
      return;
    }

    const observers: IntersectionObserver[] = [];

    HOME_SECTION_IDS.forEach((id) => {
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
  }, [showBlog]);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'blog') {
      setShowBlog(true);
      setActiveSection('blog');
      if (window.location.hash !== '#blog') {
        window.history.pushState(null, '', '#blog');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollTarget = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (showBlog) {
      setShowBlog(false);
      setActiveSection(sectionId);
      window.history.pushState(null, '', sectionId === 'hero' ? window.location.pathname : `#${sectionId}`);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollTarget);
      });
      return;
    }

    scrollTarget();
  }, [showBlog]);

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
      <Header
        activeSection={showBlog ? 'blog' : activeSection}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        {showBlog ? (
          <BlogSection
            onSelectStandard={handleSelectStandard}
            onBackHome={() => scrollToSection('hero')}
          />
        ) : (
          <>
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
          </>
        )}
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
