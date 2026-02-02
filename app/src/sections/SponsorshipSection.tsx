import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SponsorshipSectionProps {
  className?: string;
}

const SponsorshipSection = ({ className = '' }: SponsorshipSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const word1Ref = useRef<HTMLDivElement>(null);
  const word2Ref = useRef<HTMLDivElement>(null);
  const word3Ref = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px)', () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=140%',
            pin: true,
            scrub: 0.6,
          },
        });

        // ENTRANCE (0-30%)
        // Image enters from bottom
        scrollTl.fromTo(
          imageRef.current,
          { y: '100vh', scale: 1.10, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        );

        // Words enter from left with stagger
        scrollTl.fromTo(
          word1Ref.current,
          { x: '-45vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        );
        scrollTl.fromTo(
          word2Ref.current,
          { x: '-45vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.06
        );
        scrollTl.fromTo(
          word3Ref.current,
          { x: '-45vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.12
        );

        // Stats enter from right
        scrollTl.fromTo(
          statsRef.current,
          { x: '45vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.05
        );

        // Red rule draws in
        scrollTl.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', transformOrigin: 'left center' },
          0.10
        );

        // CTA fades in
        scrollTl.fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.15
        );

        // EXIT (70-100%)
        scrollTl.fromTo(
          imageRef.current,
          { y: 0, scale: 1, opacity: 1 },
          { y: '-26vh', scale: 1.06, opacity: 0, ease: 'power2.in' },
          0.70
        );

        scrollTl.fromTo(
          [word1Ref.current, word2Ref.current, word3Ref.current],
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in', stagger: 0.02 },
          0.70
        );

        scrollTl.fromTo(
          statsRef.current,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.70
        );

        scrollTl.fromTo(
          ruleRef.current,
          { scaleX: 1, opacity: 1 },
          { scaleX: 0, opacity: 0, ease: 'power2.in', transformOrigin: 'right center' },
          0.72
        );

        scrollTl.fromTo(
          ctaRef.current,
          { y: 0, opacity: 1 },
          { y: '12vh', opacity: 0, ease: 'power2.in' },
          0.74
        );

        return () => {
          scrollTl.scrollTrigger?.kill();
          scrollTl.kill();
        };
      });

      mm.add('(max-width: 767px)', () => {
        const revealTl = gsap.timeline({
          defaults: { immediateRender: false },
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });

        revealTl.fromTo(
          imageRef.current,
          { y: 28, scale: 1.03, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
          0
        );

        revealTl.fromTo(
          [word1Ref.current, word2Ref.current, word3Ref.current],
          { x: -18, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.08 },
          0.05
        );

        revealTl.fromTo(
          statsRef.current,
          { x: 18, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          0.12
        );

        revealTl.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: 'power2.out', transformOrigin: 'left center' },
          0.16
        );

        revealTl.fromTo(
          ctaRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          0.2
        );

        return () => {
          revealTl.scrollTrigger?.kill();
          revealTl.kill();
        };
      });
    }, section);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="sponsorship"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      {/* Portrait image */}
      <img
        ref={imageRef}
        src="/sponsor_portrait.jpg"
        alt="Julian Decina"
        className="absolute left-1/2 top-[52%] w-[56vw] max-w-[920px] h-auto -translate-x-1/2 -translate-y-1/2 z-[2] img-cinematic max-md:top-[60%] max-md:w-[78vw]"
      />

      {/* Left title */}
      <div className="absolute left-[6vw] top-[20vh] z-[3] max-md:left-1/2 max-md:top-[14vh] max-md:-translate-x-1/2 max-md:text-center">
        <div ref={word1Ref} className="overflow-hidden">
          <h2 className="font-display font-black uppercase text-[#F4F4F5] text-[clamp(36px,6vw,90px)] leading-[0.9] tracking-[-0.04em]">
            Let's
          </h2>
        </div>
        <div ref={word2Ref} className="overflow-hidden">
          <h2 className="font-display font-black uppercase text-[#F4F4F5] text-[clamp(36px,6vw,90px)] leading-[0.9] tracking-[-0.04em]">
            Build
          </h2>
        </div>
        <div ref={word3Ref} className="overflow-hidden">
          <h2 className="font-display font-black uppercase text-[#F4F4F5] text-[clamp(36px,6vw,90px)] leading-[0.9] tracking-[-0.04em]">
            Something
          </h2>
        </div>
      </div>

      {/* Red rule */}
      <div
        ref={ruleRef}
        className="absolute left-[6vw] top-[62vh] w-[16vw] h-[3px] bg-[#E4141B] z-[3] origin-left max-md:left-1/2 max-md:top-[36vh] max-md:w-[34vw] max-md:-translate-x-1/2"
      />

      {/* Right metrics */}
      <div
        ref={statsRef}
        className="absolute right-[6vw] top-[26vh] z-[3] text-right max-md:left-1/2 max-md:right-auto max-md:top-[44vh] max-md:-translate-x-1/2 max-md:text-center"
      >
        <div className="space-y-4">
          <p className="font-mono text-sm max-md:text-xs uppercase tracking-[0.08em] text-[#F4F4F5]">
            260K+ TikTok
          </p>
          <p className="font-mono text-sm max-md:text-xs uppercase tracking-[0.08em] text-[#F4F4F5]">
            85K+ YouTube
          </p>
          <p className="font-mono text-sm max-md:text-xs uppercase tracking-[0.08em] text-[#F4F4F5]">
            Growing Instagram
          </p>
          <p className="font-mono text-sm max-md:text-xs uppercase tracking-[0.08em] text-[#E4141B]">
            High Engagement
          </p>
        </div>
      </div>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToContact}
        className="absolute right-[6vw] bottom-[8vh] z-[3] btn-primary flex items-center gap-2 max-md:left-1/2 max-md:right-auto max-md:-translate-x-1/2"
      >
        Work With Me
        <FileText className="w-3 h-3" />
      </button>
    </section>
  );
};

export default SponsorshipSection;
