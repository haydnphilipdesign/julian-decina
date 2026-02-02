import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Work', id: 'work' },
    { label: 'Sponsorship', id: 'sponsorship' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      {/* Wordmark - always visible */}
      <div className="fixed top-[calc(3vw+16px)] left-[calc(3vw+16px)] z-[200]">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F4F4F5]/90">
          Julian Decina
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav 
        className={`fixed top-[calc(3vw+12px)] right-[calc(3vw+16px)] z-[200] hidden md:flex items-center gap-8 transition-all duration-500 ${
          isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className="font-mono text-xs uppercase tracking-[0.08em] text-[#F4F4F5]/80 hover:text-[#E4141B] transition-colors"
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className={`fixed top-[calc(14px+12px)] right-[calc(14px+12px)] z-[210] md:hidden p-2 transition-all duration-500 ${
          isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {isMobileMenuOpen ? (
          <X className="w-5 h-5 text-[#F4F4F5]" />
        ) : (
          <Menu className="w-5 h-5 text-[#F4F4F5]" />
        )}
      </button>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[205] bg-[#0B0B0D]/98 backdrop-blur-sm md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="font-display text-3xl font-bold uppercase tracking-tight text-[#F4F4F5] hover:text-[#E4141B] transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      {/* Social Links - Bottom Left */}
      <div className="fixed bottom-[calc(3vw+16px)] left-[calc(3vw+16px)] z-[200] hidden md:flex items-center gap-6">
        <a 
          href="https://instagram.com/juliandecina" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-mono text-xs uppercase tracking-[0.08em] text-[#F4F4F5]/60 hover:text-[#E4141B] transition-colors"
        >
          Instagram
        </a>
        <a 
          href="https://youtube.com/@juliandecina" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-mono text-xs uppercase tracking-[0.08em] text-[#F4F4F5]/60 hover:text-[#E4141B] transition-colors"
        >
          YouTube
        </a>
        <a 
          href="https://tiktok.com/@juliandecina_" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-mono text-xs uppercase tracking-[0.08em] text-[#F4F4F5]/60 hover:text-[#E4141B] transition-colors"
        >
          TikTok
        </a>
      </div>
    </>
  );
};

export default Navigation;
