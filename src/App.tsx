import { useEffect, useState } from 'react';
import { FibonacciCanvas } from './components/FibonacciCanvas';
import { LuxuryCursor } from './components/LuxuryCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio, type PortfolioTabKey } from './components/Portfolio';
import { GoldenRatioSection } from './components/GoldenRatioSection';
import { AboutAndLocations } from './components/AboutAndLocations';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { ScrollTelemetry } from './components/ScrollTelemetry';
import { ThemeSlider, type ThemeMode } from './components/ThemeSlider';
import { VIDEO_WORKS, type VideoWork } from './data/content';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('fibonacci-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [activeVideo, setActiveVideo] = useState<VideoWork | null>(null);
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTabKey>('all');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Videography',
  ]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('fibonacci-theme', theme);
  }, [theme]);

  const handleToggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleBookService = (serviceTitle: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle) ? prev : [...prev, serviceTitle]
    );
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenPortfolioTab = (tab: PortfolioTabKey) => {
    setPortfolioTab(tab);
    const workEl = document.getElementById('work');
    workEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-ivory transition-colors duration-500">
      {/* Original Interactive Scroll-Driven Golden Spiral Background */}
      <FibonacciCanvas theme={theme} />

      {/* Subtle Cinema Film-Grain Overlay */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[1] opacity-40"
      />

      {/* Desktop Luxury Cursor & Right-Side Golden Ratio Scroll Telemetry */}
      <LuxuryCursor />
      <ScrollTelemetry />

      {/* Navigation */}
      <Navbar theme={theme} />

      {/* Main Content */}
      <main>
        <Hero onOpenShowreel={() => setActiveVideo(VIDEO_WORKS[2])} />
        <Services
          onSelectService={handleBookService}
          onOpenPortfolioTab={handleOpenPortfolioTab}
        />
        <Portfolio
          activeTab={portfolioTab}
          onTabChange={setPortfolioTab}
          onOpenVideo={(video) => setActiveVideo(video)}
        />
        <GoldenRatioSection />
        <AboutAndLocations />
        <Contact
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
        />
      </main>

      <Footer theme={theme} />

      {/* Floating Bottom Dark / Light Theme Slider */}
      <ThemeSlider theme={theme} onChange={setTheme} />

      {/* Cinema Lightbox Modal */}
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}

export default App;
