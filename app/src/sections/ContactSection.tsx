import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Instagram, Youtube, Send, Check } from 'lucide-react';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Left content animation
      gsap.fromTo(
        leftRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          },
        }
      );

      // Form card animation
      gsap.fromTo(
        formRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Message sent! I\'ll get back to you within 2 business days.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative bg-[#0B0B0D] py-[10vh] px-[6vw] ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column */}
          <div ref={leftRef}>
            <h2 className="font-display font-black uppercase text-[#F4F4F5] text-[clamp(32px,5vw,64px)] leading-[0.9] tracking-[-0.03em] mb-6">
              Let's Work<br />Together.
            </h2>
            <p className="font-mono text-sm text-[#A7A7AD] max-w-md mb-8">
              Interested in a collaboration? Drop me a message and let's make something epic.
            </p>

            {/* Direct email */}
            <a
              href="mailto:info@juliandecina.com"
              className="inline-flex items-center gap-2 font-mono text-sm text-[#F4F4F5] hover:text-[#E4141B] transition-colors mb-8"
            >
              <Mail className="w-4 h-4" />
              info@juliandecina.com
            </a>

            {/* Social links */}
            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com/juliandecina"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F4F4F5]/60 hover:text-[#E4141B] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
              <a
                href="https://youtube.com/@juliandecina"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F4F4F5]/60 hover:text-[#E4141B] transition-colors"
              >
                <Youtube className="w-4 h-4" />
                YouTube
              </a>
            </div>
          </div>

          {/* Right column - Form */}
          <div
            ref={formRef}
            className="bg-[#141419] border border-[#2a2a30] p-6 md:p-8"
          >
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[#E4141B]/10 flex items-center justify-center mb-4">
                  <Check className="w-8 h-8 text-[#E4141B]" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#F4F4F5] mb-2">
                  Message Sent!
                </h3>
                <p className="font-mono text-sm text-[#A7A7AD]">
                  I'll hit you back soon. Let's get these gains.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] mb-2">
                      Brand / Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full"
                      placeholder="Who you repping?"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] mb-2">
                      Partnership Type
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-transparent"
                    >
                      <option value="">What kind of collab?</option>
                      <option value="sponsored-post">Sponsored Post</option>
                      <option value="brand-ambassador">Brand Ambassador</option>
                      <option value="product-review">Product Review</option>
                      <option value="event">Event Appearance</option>
                      <option value="other">Something Else</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] mb-2">
                    Tell Me More
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full resize-none"
                    placeholder="What's the vision? Drop the details here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-filled w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-3 h-3" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-[#2a2a30]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-xs text-[#A7A7AD]">
              © {new Date().getFullYear()} Julian Decina. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com/juliandecina"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] hover:text-[#E4141B] transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://youtube.com/@juliandecina"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] hover:text-[#E4141B] transition-colors"
              >
                YouTube
              </a>
              <a
                href="https://tiktok.com/@juliandecina_"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.08em] text-[#A7A7AD] hover:text-[#E4141B] transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
