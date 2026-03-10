import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const diagonalRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.3 });
      
      // Image window entrance
      loadTl.fromTo(
        imageRef.current,
        { opacity: 0, x: isRTL ? '-12vw' : '12vw', scale: 1.06 },
        { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power2.out' },
        0
      );
      
      // Diagonal shutter entrance
      loadTl.fromTo(
        diagonalRef.current,
        { x: isRTL ? '-60vw' : '60vw' },
        { x: 0, duration: 1.1, ease: 'power3.out' },
        0.1
      );
      
      // Label entrance
      loadTl.fromTo(
        labelRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        0.4
      );
      
      // Headline entrance
      loadTl.fromTo(
        headlineRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        0.5
      );
      
      // Subheadline entrance
      loadTl.fromTo(
        subheadlineRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
        0.65
      );
      
      // CTA entrance
      loadTl.fromTo(
        ctaRef.current,
        { y: 18, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
        0.8
      );
      
      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([imageRef.current, diagonalRef.current, headlineRef.current, subheadlineRef.current, ctaRef.current, labelRef.current], {
              opacity: 1, x: 0, y: 0, scale: 1
            });
          }
        }
      });
      
      // EXIT phase (70% - 100%)
      // Headline exit
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: isRTL ? '18vw' : '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      // Subheadline exit
      scrollTl.fromTo(
        subheadlineRef.current,
        { x: 0, opacity: 1 },
        { x: isRTL ? '14vw' : '-14vw', opacity: 0, ease: 'power2.in' },
        0.72
      );
      
      // CTA exit
      scrollTl.fromTo(
        ctaRef.current,
        { x: 0, opacity: 1 },
        { x: isRTL ? '10vw' : '-10vw', opacity: 0, ease: 'power2.in' },
        0.74
      );
      
      // Label exit
      scrollTl.fromTo(
        labelRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
      
      // Image window exit
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: isRTL ? '10vw' : '-10vw', scale: 0.96, opacity: 0, ease: 'power2.in' },
        0.7
      );
      
      // Diagonal shutter exit
      scrollTl.fromTo(
        diagonalRef.current,
        { x: 0 },
        { x: isRTL ? '55vw' : '-55vw', ease: 'power2.in' },
        0.7
      );
      
    }, sectionRef);
    
    return () => ctx.revert();
  }, [isRTL]);
  
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#F6F6F6] geometric-pattern"
    >
      {/* Diagonal Shutter (Gold) */}
      <div
        ref={diagonalRef}
        className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} w-[65vw] h-full bg-[#C9A96A]/85 z-[3] ${
          isRTL ? 'diagonal-shutter-left' : 'diagonal-shutter-right'
        }`}
      />
      
      {/* Hero Image Window */}
      <div
        ref={imageRef}
        className={`absolute ${isRTL ? 'left-[6vw]' : 'left-[52vw]'} top-[18vh] w-[42vw] h-[64vh] z-[2]`}
      >
        <div className="relative w-full h-full image-frame">
          <img
            src="/hero-living.jpg"
            alt="Interior Design"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      {/* Content */}
      <div className={`absolute ${isRTL ? 'right-[9vw] text-right' : 'left-[9vw] text-left'} top-0 h-full flex flex-col justify-center z-[5] max-w-[38vw]`}>
        {/* Label */}
        <span
          ref={labelRef}
          className={`font-mono-en text-xs tracking-[0.2em] text-[#6E6E6E] mb-8 ${
            isRTL ? 'font-mono-en' : 'font-mono-en'
          }`}
        >
          {t('hero.label')}
        </span>
        
        {/* Headline */}
        <h1
          ref={headlineRef}
          className={`font-heading-en text-[clamp(36px,5vw,72px)] font-semibold text-[#111111] leading-[0.95] mb-8 ${
            isRTL ? 'font-heading-ar' : 'font-heading-en'
          }`}
        >
          {t('hero.headline')}
        </h1>
        
        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className={`font-body-en text-lg md:text-xl text-[#6E6E6E] leading-relaxed mb-10 max-w-[32vw] ${
            isRTL ? 'font-body-ar mr-auto' : 'font-body-en'
          }`}
        >
          {t('hero.subheadline')}
        </p>
        
        {/* CTA Buttons */}
        <div ref={ctaRef} className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <button 
            onClick={() => scrollToSection('#work')}
            className="btn-primary"
          >
            {t('hero.cta.primary')}
          </button>
          <button 
            onClick={() => scrollToSection('#contact')}
            className="text-link"
          >
            {t('hero.cta.secondary')}
            {isRTL ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
          </button>
        </div>
      </div>
    </section>
  );
}
