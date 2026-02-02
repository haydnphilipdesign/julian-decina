import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const julianRef = useRef<HTMLHeadingElement>(null);
  const decinaRef = useRef<HTMLHeadingElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const ghostImageRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ delay: 0.3 });

      // Ghost image
      if (ghostImageRef.current) {
        loadTl.fromTo(
          ghostImageRef.current,
          { opacity: 0, y: 20 },
          { opacity: 0.12, y: 0, duration: 1, ease: 'power2.out' },
          0
        );
      }

      // Hero image
      if (imageRef.current) {
        loadTl.fromTo(
          imageRef.current,
          { y: '18vh', scale: 1.08, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
          0
        );
      }

      // JULIAN text
      if (julianRef.current) {
        loadTl.fromTo(
          julianRef.current,
          { x: '-12vw', opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
          0.1
        );
      }

      // DECINA text
      if (decinaRef.current) {
        loadTl.fromTo(
          decinaRef.current,
          { x: '12vw', opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
          0.1
        );
      }

      // Red rule
      if (ruleRef.current) {
        loadTl.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: 'power2.out' },
          0.4
        );
      }

      // Tagline
      if (taglineRef.current) {
        loadTl.fromTo(
          taglineRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          0.5
        );
      }

      // CTA
      if (ctaRef.current) {
        loadTl.fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          0.58
        );
      }

      mm.add('(min-width: 768px)', () => {
        // Scroll-driven exit animation (desktop/tablet)
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 0.6,
            onLeaveBack: () => {
              // Reset all elements to visible when scrolling back to top
              gsap.set([imageRef.current, julianRef.current, decinaRef.current, ruleRef.current, taglineRef.current, ctaRef.current], {
                opacity: 1,
                x: 0,
                y: 0,
                scaleX: 1,
              });
            },
          },
        });

        // ENTRANCE (0-30%): Hold - elements already in place from load animation
        // SETTLE (30-70%): Static
        // EXIT (70-100%): Elements exit

        // Image exit
        scrollTl.fromTo(
          imageRef.current,
          { y: 0, scale: 1, opacity: 1 },
          { y: '-22vh', scale: 1.06, opacity: 0, ease: 'power2.in' },
          0.70
        );

        // Ghost image exit
        scrollTl.fromTo(
          ghostImageRef.current,
          { opacity: 0.12 },
          { opacity: 0, ease: 'power2.in' },
          0.70
        );

        // JULIAN exit
        scrollTl.fromTo(
          julianRef.current,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.70
        );

        // DECINA exit
        scrollTl.fromTo(
          decinaRef.current,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.70
        );

        // Red rule exit
        scrollTl.fromTo(
          ruleRef.current,
          { scaleX: 1, opacity: 1 },
          { scaleX: 0, opacity: 0, ease: 'power2.in', transformOrigin: 'right center' },
          0.72
        );

        // Tagline exit
        scrollTl.fromTo(
          taglineRef.current,
          { y: 0, opacity: 1 },
          { y: '12vh', opacity: 0, ease: 'power2.in' },
          0.74
        );

        // CTA exit
        scrollTl.fromTo(
          ctaRef.current,
          { y: 0, opacity: 1 },
          { y: '12vh', opacity: 0, ease: 'power2.in' },
          0.76
        );

        return () => {
          scrollTl.scrollTrigger?.kill();
          scrollTl.kill();
        };
      });
    }, section);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      {/* Ghost image for depth */}
      <img
        ref={ghostImageRef}
        src="/hero_portrait.jpg"
        alt=""
        className="absolute left-1/2 top-[52%] w-[56vw] max-w-[920px] h-auto -translate-x-1/2 -translate-y-1/2 opacity-0 pointer-events-none max-md:top-[58%] max-md:w-[78vw]"
        style={{ marginLeft: '2vw' }}
      />

      {/* Hero portrait */}
      <img
        ref={imageRef}
        src="/hero_portrait.jpg"
        alt="Julian Decina"
        className="absolute left-1/2 top-[52%] w-[56vw] max-w-[920px] h-auto -translate-x-1/2 -translate-y-1/2 z-[2] img-cinematic max-md:top-[58%] max-md:w-[78vw]"
      />

      {/* Name */}
      <div className="absolute left-[6vw] right-[6vw] top-[18vh] z-[3] flex flex-wrap items-baseline justify-between gap-x-[4vw] max-[399px]:flex-col max-[399px]:items-center max-[399px]:gap-y-1">
        {/* JULIAN text - left */}
        <h1
          ref={julianRef}
          className="shrink-0 font-display font-black uppercase text-[#F4F4F5] text-[clamp(48px,10vw,140px)] leading-[0.85] tracking-[-0.04em] whitespace-nowrap max-[399px]:w-full max-[399px]:text-center"
        >
          Julian
        </h1>

        {/* DECINA text - right */}
        <h1
          ref={decinaRef}
          className="shrink-0 font-display font-black uppercase text-[#F4F4F5] text-[clamp(48px,10vw,140px)] leading-[0.85] tracking-[-0.04em] whitespace-nowrap max-[399px]:w-full max-[399px]:text-center"
        >
          Decina
        </h1>
      </div>

      {/* Red underline rule */}
      <div
        ref={ruleRef}
        className="absolute left-[6vw] top-[34vh] w-[18vw] h-[3px] bg-[#E4141B] z-[3] origin-left"
      />

      {/* Micro tagline */}
      <p
        ref={taglineRef}
        className="absolute left-[6vw] top-[38vh] z-[3] font-mono text-xs uppercase tracking-[0.12em] text-[#A7A7AD]"
      >
        Fitness • Lifestyle • Content
      </p>

      {/* CTA Button */}
      <a
        ref={ctaRef}
        href="https://youtube.com/@juliandecina"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-[6vw] bottom-[8vh] z-[3] btn-primary flex items-center gap-2"
      >
        Watch on YouTube
        <ExternalLink className="w-3 h-3" />
      </a>
    </section>
  );
};

export default HeroSection;
