import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        imageRef.current,
        { x: isRTL ? 60 : -60, opacity: 0, scale: 0.95 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );
      
      // Content animation
      gsap.fromTo(
        contentRef.current,
        { x: isRTL ? -40 : 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          }
        }
      );
    }, sectionRef);
    
    return () => ctx.revert();
  }, [isRTL]);
  
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="relative py-24 bg-[#F6F6F6]"
    >
      <div className="section-padding">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          {/* Image */}
          <div 
            ref={imageRef}
            className={`relative ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
              {/* Decorative frame */}
              <div className={`absolute -top-4 ${isRTL ? '-right-4' : '-left-4'} w-full h-full border-2 border-[#C9A96A]/30`} />
              
              {/* Main image */}
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src="/designer-photo.png"
                  alt="Amr Khaled Bahaj"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              
              {/* Accent corner */}
              <div className={`absolute -bottom-3 ${isRTL ? '-left-3' : '-right-3'} w-20 h-20 bg-[#C9A96A]`} />
            </div>
          </div>
          
          {/* Content */}
          <div 
            ref={contentRef}
            className={`${isRTL ? 'lg:order-1 text-right' : 'lg:order-2 text-left'}`}
          >
            <span className="font-mono-en text-xs tracking-[0.2em] text-[#C9A96A] mb-4 block">
              {t('hero.label')}
            </span>
            
            <h2 className={`font-heading-en text-[clamp(34px,4vw,52px)] font-semibold text-[#111111] leading-tight mb-6 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
              {t('about.title')}
            </h2>
            
            <p className={`font-body-en text-lg text-[#C9A96A] mb-8 ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
              {t('about.subtitle')}
            </p>
            
            <div className="space-y-5 mb-10">
              <p className={`font-body-en text-base text-[#6E6E6E] leading-relaxed ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
                {t('about.paragraph1')}
              </p>
              <p className={`font-body-en text-base text-[#6E6E6E] leading-relaxed ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
                {t('about.paragraph2')}
              </p>
              <p className={`font-body-en text-base text-[#6E6E6E] leading-relaxed ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
                {t('about.paragraph3')}
              </p>
            </div>
            
            <button 
              onClick={scrollToContact}
              className={`btn-primary ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              {t('about.cta')}
              {isRTL ? <ArrowLeft size={18} className="inline-block mr-2" /> : <ArrowRight size={18} className="inline-block ml-2" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
