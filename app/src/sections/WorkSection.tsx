import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ExternalLink } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  className?: string;
}

const workItems = [
  {
    id: 1,
    type: 'video',
    title: 'Push Day Vlog',
    description: 'Intense chest and triceps workout session',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    videoId: 'dQw4w9WgXcQ',
    platform: 'YouTube',
  },
  {
    id: 2,
    type: 'video',
    title: 'What I Eat in a Day',
    description: 'Full day of eating for muscle growth',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    videoId: 'dQw4w9WgXcQ',
    platform: 'YouTube',
  },
  {
    id: 3,
    type: 'image',
    title: 'Morning Routine',
    description: 'Starting the day with discipline',
    image: '/about_portrait.jpg',
    platform: 'Instagram',
  },
  {
    id: 4,
    type: 'image',
    title: 'Supplement Stack',
    description: 'What fuels the gains',
    image: '/sponsor_portrait.jpg',
    platform: 'Instagram',
  },
  {
    id: 5,
    type: 'image',
    title: 'Travel Training',
    description: 'No excuses, anywhere',
    image: '/partners_portrait.jpg',
    platform: 'Instagram',
  },
];

const WorkSection = ({ className = '' }: WorkSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: '10vh', scale: 0.98, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 55%',
              scrub: true,
            },
          }
        );

        // Parallax on inner image
        const img = card.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { y: -12 },
            {
              y: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className={`relative bg-[#0B0B0D] py-[10vh] px-[6vw] ${className}`}
    >
      {/* Title */}
      <div ref={titleRef} className="mb-12">
        <h2 className="font-display font-black uppercase text-[#F4F4F5] text-[clamp(32px,5vw,64px)] leading-[0.9] tracking-[-0.03em] mb-4">
          Latest Work
        </h2>
        <p className="font-mono text-sm text-[#A7A7AD] max-w-md">
          A mix of training, lifestyle, and brand storytelling.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left column - videos */}
        <div className="space-y-6">
          {workItems.filter(item => item.type === 'video').map((item, idx) => (
            <div
              key={item.id}
              ref={el => { cardsRef.current[idx] = el; }}
              className="group relative aspect-video bg-[#141419] overflow-hidden cursor-pointer card-hover"
              onClick={() => item.videoId && setSelectedVideo(item.videoId)}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover img-cinematic transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex items-center gap-2 text-white">
                  <Play className="w-8 h-8" />
                  <span className="font-mono text-xs uppercase tracking-widest">Watch</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#E4141B] mb-1">
                  {item.platform}
                </p>
                <h3 className="font-display font-bold text-white text-lg">{item.title}</h3>
                <p className="font-mono text-xs text-[#A7A7AD] mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right column - images */}
        <div className="space-y-6">
          {workItems.filter(item => item.type === 'image').map((item, idx) => (
            <div
              key={item.id}
              ref={el => { cardsRef.current[idx + 2] = el; }}
              className="group relative aspect-[4/5] bg-[#141419] overflow-hidden cursor-pointer card-hover"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover img-cinematic transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex items-center gap-2 text-white">
                  <ExternalLink className="w-6 h-6" />
                  <span className="font-mono text-xs uppercase tracking-widest">View</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#E4141B] mb-1">
                  {item.platform}
                </p>
                <h3 className="font-display font-bold text-white text-lg">{item.title}</h3>
                <p className="font-mono text-xs text-[#A7A7AD] mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Dialog */}
      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl bg-[#0B0B0D] border-[#2a2a30] p-0">
          <DialogTitle className="sr-only">Video Player</DialogTitle>
          {selectedVideo && (
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo}?autoplay=1&rel=0&modestbranding=1`}
                title="YouTube video player"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default WorkSection;
