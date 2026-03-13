import { useEffect, useState } from 'react';
import HeroSection from './sections/HeroSection';
import IntroductionSection from './sections/IntroductionSection';
import TheorySection from './sections/TheorySection';
import DataSection from './sections/DataSection';
import PythonCodeSection from './sections/PythonCodeSection';
import ResultsSection from './sections/ResultsSection';
import CriticalAnalysisSection from './sections/CriticalAnalysisSection';
import MLConceptsSection from './sections/MLConceptsSection';
import FooterSection from './sections/FooterSection';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'introduction', 'theory', 'data', 'python', 'results', 'analysis', 'ml-concepts'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#1A1D21] text-[#E8E9EB]">
      <Navigation activeSection={activeSection} />
      <main>
        <section id="hero">
          <HeroSection />
        </section>
        <section id="introduction">
          <IntroductionSection />
        </section>
        <section id="theory">
          <TheorySection />
        </section>
        <section id="data">
          <DataSection />
        </section>
        <section id="python">
          <PythonCodeSection />
        </section>
        <section id="results">
          <ResultsSection />
        </section>
        <section id="analysis">
          <CriticalAnalysisSection />
        </section>
        <section id="ml-concepts">
          <MLConceptsSection />
        </section>
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
