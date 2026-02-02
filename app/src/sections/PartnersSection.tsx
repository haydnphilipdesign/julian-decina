import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PartnersSectionProps {
  className?: string;
}

const partners = [
  { name: 'Young LA', status: 'current', tier: 'premium' },
  { name: 'Axe & Sledge', status: 'current', tier: 'standard' },
];

const PartnersSection = ({ className = '' }: PartnersSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inviteRef = useRef<HTMLParagraphElement>(null);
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
            end: '+=130%',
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

        // Headline enters from left
        scrollTl.fromTo(
          headlineRef.current,
          { x: '-45vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        );

        // Partner list enters from right
        scrollTl.fromTo(
          listRef.current,
          { x: '45vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.05
        );

        // Invite line fades in
        scrollTl.fromTo(
          inviteRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.10
        );

        // Red rule draws in
        scrollTl.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', transformOrigin: 'left center' },
          0.08
        );

        // CTA fades in
        scrollTl.fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.12
        );

        // EXIT (70-100%)
        scrollTl.fromTo(
          imageRef.current,
          { y: 0, scale: 1, opacity: 1 },
          { y: '-26vh', scale: 1.06, opacity: 0, ease: 'power2.in' },
          0.70
        );

        scrollTl.fromTo(
          headlineRef.current,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.70
        );

        scrollTl.fromTo(
          listRef.current,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.70
        );

        scrollTl.fromTo(
          inviteRef.current,
          { y: 0, opacity: 1 },
          { y: 10, opacity: 0, ease: 'power2.in' },
          0.72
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
          headlineRef.current,
          { x: -18, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
          0.05
        );

        revealTl.fromTo(
          listRef.current,
          { x: 18, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
          0.1
        );

        revealTl.fromTo(
          inviteRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          0.16
        );

        revealTl.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: 'power2.out', transformOrigin: 'left center' },
          0.18
        );

        revealTl.fromTo(
          ctaRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          0.22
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
      id="partners"
      className={`section-pinned bg-[#0B0B0D] ${className}`}
    >
      {/* Portrait image */}
      <img
        ref={imageRef}
        src="/partners_portrait.jpg"
        alt="Julian Decina"
        className="absolute left-1/2 top-[52%] w-[56vw] max-w-[920px] h-auto -translate-x-1/2 -translate-y-1/2 z-[2] img-cinematic max-md:top-[60%] max-md:w-[78vw]"
      />

      {/* Left headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[22vh] z-[3] font-display font-black uppercase text-[#F4F4F5] text-[clamp(42px,7vw,100px)] leading-[0.9] tracking-[-0.04em] max-md:left-1/2 max-md:top-[14vh] max-md:-translate-x-1/2 max-md:text-center"
      >
        Partners
      </h2>

      {/* Red rule */}
      <div
        ref={ruleRef}
        className="absolute left-[6vw] top-[40vh] w-[16vw] h-[3px] bg-[#E4141B] z-[3] origin-left max-md:left-1/2 max-md:top-[32vh] max-md:w-[34vw] max-md:-translate-x-1/2"
      />

      {/* Right partner list */}
      <div
        ref={listRef}
        className="absolute right-[6vw] top-[26vh] z-[3] text-right max-md:left-1/2 max-md:right-auto max-md:top-[40vh] max-md:-translate-x-1/2 max-md:text-center"
      >
        <div className="space-y-5">
          {partners.map((partner) => (
            <div key={partner.name} className="flex items-center justify-end gap-3 max-md:justify-center">
              <span className={`font-mono text-xs uppercase tracking-[0.08em] ${
                partner.status === 'past' ? 'text-[#A7A7AD]' : 'text-[#E4141B]'
              }`}>
                {partner.status === 'past' ? '(Past)' : ''}
              </span>
              <p className="font-mono text-sm uppercase tracking-[0.08em] text-[#F4F4F5]">
                {partner.name}
              </p>
            </div>
          ))}
        </div>
        <p
          ref={inviteRef}
          className="font-mono text-xs text-[#A7A7AD] mt-6 italic"
        >
          Your brand here? Let's make it happen.
        </p>
      </div>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToContact}
        className="absolute right-[6vw] bottom-[8vh] z-[3] btn-primary flex items-center gap-2 max-md:left-1/2 max-md:right-auto max-md:-translate-x-1/2"
      >
        Collab With Me
        <FileText className="w-3 h-3" />
      </button>
    </section>
  );
};

export default PartnersSection;
