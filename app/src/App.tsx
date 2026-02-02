import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import WorkSection from './sections/WorkSection';
import SponsorshipSection from './sections/SponsorshipSection';
import PartnersSection from './sections/PartnersSection';
import TestimonialSection from './sections/TestimonialSection';
import ContactSection from './sections/ContactSection';
import Navigation from './components/Navigation';
import FrameOverlay from './components/FrameOverlay';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    let snapTrigger: ScrollTrigger | null = null;

    // Global snap for pinned sections (desktop only)
    const setupGlobalSnap = () => {
      snapTrigger?.kill();
      snapTrigger = null;

      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      snapTrigger = ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            return pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
          },
          duration: { min: 0.18, max: 0.45 },
          delay: 0.05,
          ease: 'power2.out',
        },
      });
    };

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      // Delay to allow all section ScrollTriggers to initialize
      const timer = window.setTimeout(setupGlobalSnap, 500);
      return () => {
        clearTimeout(timer);
        snapTrigger?.kill();
        snapTrigger = null;
      };
    });

    return () => {
      mm.revert();
      snapTrigger?.kill();
      snapTrigger = null;
    };
  }, []);

  useEffect(() => {
    // Refresh ScrollTrigger on resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={mainRef} className="relative bg-[#0B0B0D] min-h-screen">
      {/* Fixed overlays */}
      <FrameOverlay />
      <div className="grain-overlay" />
      <div className="vignette" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Sections */}
      <main className="relative">
        <HeroSection className="z-10" />
        <AboutSection className="z-20" />
        <WorkSection className="z-30" />
        <SponsorshipSection className="z-40" />
        <PartnersSection className="z-50" />
        <TestimonialSection className="z-[60]" />
        <ContactSection className="z-[70]" />
      </main>
    </div>
  );
}

export default App;
