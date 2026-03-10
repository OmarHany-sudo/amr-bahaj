import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProjectChapterProps {
  title: string;
  description: string;
  location: string;
  image: string;
  cta: string;
  imagePosition: 'left' | 'right';
  index: number;
}

function ProjectChapter({ title, description, location, image, cta, imagePosition, index }: ProjectChapterProps) {
  const { isRTL } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const diagonalRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLSpanElement>(null);
  
  const isImageLeft = imagePosition === 'left';
  const actualImageLeft = isRTL ? !isImageLeft : isImageLeft;
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });
      
      // ENTRANCE (0% - 30%)
      // Image entrance
      scrollTl.fromTo(
        imageRef.current,
        { 
          x: actualImageLeft ? (isRTL ? '60vw' : '-60vw') : (isRTL ? '-60vw' : '60vw'), 
          opacity: 0, 
          scale: 1.08 
        },
        { 
          x: 0, 
          opacity: 1, 
          scale: 1, 
          ease: 'none' 
        },
        0
      );
      
      // Diagonal entrance
      scrollTl.fromTo(
        diagonalRef.current,
        { x: actualImageLeft ? (isRTL ? '-70vw' : '70vw') : (isRTL ? '70vw' : '-70vw') },
        { x: 0, ease: 'none' },
        0
      );
      
      // Text entrance
      scrollTl.fromTo(
        textRef.current,
        { x: actualImageLeft ? (isRTL ? '-40vw' : '40vw') : (isRTL ? '40vw' : '-40vw'), opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );
      
      // Caption entrance
      scrollTl.fromTo(
        captionRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );
      
      // SETTLE (30% - 70%) - hold position
      
      // EXIT (70% - 100%)
      // Image exit
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { 
          x: actualImageLeft ? (isRTL ? '-18vw' : '-18vw') : (isRTL ? '18vw' : '18vw'), 
          opacity: 0, 
          ease: 'power2.in' 
        },
        0.7
      );
      
      // Diagonal exit
      scrollTl.fromTo(
        diagonalRef.current,
        { x: 0 },
        { x: actualImageLeft ? (isRTL ? '60vw' : '-60vw') : (isRTL ? '-60vw' : '60vw'), ease: 'power2.in' },
        0.7
      );
      
      // Text exit
      scrollTl.fromTo(
        textRef.current,
        { x: 0, opacity: 1 },
        { 
          x: actualImageLeft ? (isRTL ? '18vw' : '18vw') : (isRTL ? '-18vw' : '-18vw'), 
          opacity: 0, 
          ease: 'power2.in' 
        },
        0.7
      );
      
      // Caption exit
      scrollTl.fromTo(
        captionRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
      
    }, sectionRef);
    
    return () => ctx.revert();
  }, [actualImageLeft, isRTL]);
  
  return (
    <div 
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#F6F6F6]"
      style={{ zIndex: 100 + index }}
    >
      {/* Diagonal Shutter */}
      <div
        ref={diagonalRef}
        className={`absolute top-0 ${actualImageLeft ? (isRTL ? 'right-0' : 'right-0') : (isRTL ? 'left-0' : 'left-0')} w-[60vw] h-full bg-[#C9A96A]/75 z-[3] ${
          actualImageLeft ? (isRTL ? 'diagonal-shutter-right' : 'diagonal-shutter-right') : (isRTL ? 'diagonal-shutter-left' : 'diagonal-shutter-left')
        }`}
      />
      
      {/* Image Window */}
      <div
        ref={imageRef}
        className={`absolute ${actualImageLeft ? (isRTL ? 'right-[6vw]' : 'left-[6vw]') : (isRTL ? 'left-[6vw]' : 'right-[6vw]')} top-[14vh] w-[46vw] h-[72vh] z-[2]`}
      >
        <div className="relative w-full h-full image-frame">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      {/* Text Block */}
      <div
        ref={textRef}
        className={`absolute ${actualImageLeft ? (isRTL ? 'left-[9vw] text-right' : 'right-[9vw] text-left') : (isRTL ? 'right-[9vw] text-left' : 'left-[9vw] text-right')} top-[26vh] w-[34vw] z-[4]`}
      >
        <h2 className={`font-heading-en text-[clamp(32px,4vw,56px)] font-semibold text-[#111111] leading-tight mb-6 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
          {title}
        </h2>
        <p className={`font-body-en text-base md:text-lg text-[#6E6E6E] leading-relaxed mb-8 ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
          {description}
        </p>
        <button className={`text-link ${isRTL ? 'flex-row-reverse' : ''}`}>
          {cta}
          {isRTL ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
        </button>
      </div>
      
      {/* Caption */}
      <span
        ref={captionRef}
        className={`absolute ${actualImageLeft ? (isRTL ? 'left-[9vw]' : 'right-[9vw]') : (isRTL ? 'right-[9vw]' : 'left-[9vw]')} top-[78vh] font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] z-[4]`}
      >
        {location}
      </span>
    </div>
  );
}

export default function Projects() {
  const { t, isRTL } = useLanguage();
  const headerRef = useRef<HTMLDivElement>(null);
  
  const projects: ProjectChapterProps[] = [
    {
      title: t('projects.livingRoom') as string,
      description: t('projects.livingDesc') as string,
      location: `${t('projects.residential')} • ${t('location.cairo')}`,
      image: '/living-chapter.jpg',
      cta: t('projects.explore') as string,
      imagePosition: 'left',
      index: 0,
    },
    {
      title: t('projects.bedroom') as string,
      description: t('projects.bedroomDesc') as string,
      location: `${t('projects.residential')} • ${t('location.newCairo')}`,
      image: '/bedroom-chapter.jpg',
      cta: t('projects.seeDetails') as string,
      imagePosition: 'right',
      index: 1,
    },
    {
      title: t('projects.kitchen') as string,
      description: t('projects.kitchenDesc') as string,
      location: `${t('projects.residential')} • ${t('location.sheikhZayed')}`,
      image: '/kitchen-chapter.jpg',
      cta: t('projects.viewLayout') as string,
      imagePosition: 'left',
      index: 2,
    },
    {
      title: t('projects.dining') as string,
      description: t('projects.diningDesc') as string,
      location: `${t('projects.residential')} • ${t('location.sixthOctober')}`,
      image: '/dining-chapter.jpg',
      cta: t('projects.exploreSpace') as string,
      imagePosition: 'right',
      index: 3,
    },
    {
      title: t('projects.office') as string,
      description: t('projects.officeDesc') as string,
      location: `${t('projects.residential')} • ${t('location.cairo')}`,
      image: '/office-chapter.jpg',
      cta: t('projects.seePlan') as string,
      imagePosition: 'left',
      index: 4,
    },
    {
      title: t('projects.cafe') as string,
      description: t('projects.cafeDesc') as string,
      location: `${t('projects.commercial')} • ${t('location.alexandria')}`,
      image: '/cafe-chapter.jpg',
      cta: t('projects.viewConcept') as string,
      imagePosition: 'right',
      index: 5,
    },
  ];
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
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
    });
    
    return () => ctx.revert();
  }, []);
  
  return (
    <section id="work" className="relative">
      {/* Section Header */}
      <div ref={headerRef} className="section-padding py-20 bg-[#F6F6F6]">
        <div className={`max-w-3xl ${isRTL ? 'mr-auto text-right' : 'ml-auto text-left'}`}>
          <h2 className={`font-heading-en text-[clamp(34px,4.2vw,58px)] font-semibold text-[#111111] mb-4 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
            {t('projects.title')}
          </h2>
          <p className={`font-body-en text-lg text-[#6E6E6E] ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
            {t('projects.subtitle')}
          </p>
        </div>
      </div>
      
      {/* Project Chapters */}
      {projects.map((project, index) => (
        <ProjectChapter
          key={index}
          {...project}
          index={index}
        />
      ))}
    </section>
  );
}
