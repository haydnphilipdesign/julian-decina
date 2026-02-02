import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const FrameOverlay = () => {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (frameRef.current) {
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
      );
    }
  }, []);

  return (
    <div 
      ref={frameRef}
      className="frame-overlay"
      aria-hidden="true"
    />
  );
};

export default FrameOverlay;
