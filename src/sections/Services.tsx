import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Home, Building2, Layout, Box, Palette, ClipboardCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Home,
    titleKey: 'services.residential',
    descKey: 'services.residentialDesc',
  },
  {
    icon: Building2,
    titleKey: 'services.commercial',
    descKey: 'services.commercialDesc',
  },
  {
    icon: Layout,
    titleKey: 'services.planning',
    descKey: 'services.planningDesc',
  },
  {
    icon: Box,
    titleKey: 'services.visualization',
    descKey: 'services.visualizationDesc',
  },
  {
    icon: Palette,
    titleKey: 'services.materials',
    descKey: 'services.materialsDesc',
  },
  {
    icon: ClipboardCheck,
    titleKey: 'services.coordination',
    descKey: 'services.coordinationDesc',
  },
];

const processSteps = [
  { num: '01', titleKey: 'process.discover', descKey: 'process.discoverDesc' },
  { num: '02', titleKey: 'process.concept', descKey: 'process.conceptDesc' },
  { num: '03', titleKey: 'process.design', descKey: 'process.designDesc' },
  { num: '04', titleKey: 'process.deliver', descKey: 'process.deliverDesc' },
];

export default function Services() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          }
        }
      );
      
      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
            }
          }
        );
      }
      
      // Process steps animation
      const steps = processRef.current?.querySelectorAll('.process-step');
      if (steps) {
        gsap.fromTo(
          steps,
          { x: isRTL ? 20 : -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 80%',
            }
          }
        );
      }
    }, sectionRef);
    
    return () => ctx.revert();
  }, [isRTL]);
  
  return (
    <section 
      ref={sectionRef}
      id="services" 
      className="relative py-24 bg-[#F6F6F6] geometric-pattern"
    >
      <div className="section-padding">
        {/* Header */}
        <div ref={headerRef} className={`max-w-3xl mb-16 ${isRTL ? 'mr-auto text-right' : 'ml-auto text-left'}`}>
          <h2 className={`font-heading-en text-[clamp(34px,4.2vw,58px)] font-semibold text-[#111111] mb-4 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
            {t('services.title')}
          </h2>
          <p className={`font-body-en text-lg text-[#6E6E6E] ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
            {t('services.subtitle')}
          </p>
        </div>
        
        {/* Services Grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="service-card group p-8 bg-white border border-[#E5E5E5] hover:border-[#C9A96A] transition-all duration-500 card-hover"
              >
                <div className="w-14 h-14 flex items-center justify-center border border-[#E5E5E5] group-hover:border-[#C9A96A] group-hover:bg-[#C9A96A]/10 transition-all duration-300 mb-6">
                  <Icon size={24} className="text-[#111111] group-hover:text-[#C9A96A] transition-colors" strokeWidth={1.5} />
                </div>
                <h3 className={`font-heading-en text-xl font-semibold text-[#111111] mb-3 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                  {t(service.titleKey)}
                </h3>
                <p className={`font-body-en text-sm text-[#6E6E6E] leading-relaxed ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
                  {t(service.descKey)}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* Process Section */}
        <div className={`max-w-4xl ${isRTL ? 'mr-auto text-right' : 'ml-auto text-left'}`}>
          <h3 className={`font-heading-en text-2xl md:text-3xl font-semibold text-[#111111] mb-10 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
            {t('process.title')}
          </h3>
          
          <div ref={processRef} className="relative">
            {/* Vertical Line */}
            <div className={`absolute ${isRTL ? 'right-[19px]' : 'left-[19px]'} top-0 bottom-0 w-px bg-[#E5E5E5]`} />
            
            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div 
                  key={index} 
                  className={`process-step flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <div className="relative z-10 w-10 h-10 flex items-center justify-center bg-[#F6F6F6] border border-[#C9A96A]">
                    <span className="font-mono-en text-sm text-[#C9A96A]">{step.num}</span>
                  </div>
                  <div className={`flex-1 pt-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <h4 className={`font-heading-en text-lg font-semibold text-[#111111] mb-1 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                      {t(step.titleKey)}
                    </h4>
                    <p className={`font-body-en text-sm text-[#6E6E6E] ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
