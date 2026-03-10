import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, Mail, MapPin, Instagram, Facebook, Send } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'residential',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(
        leftRef.current,
        { x: isRTL ? 40 : -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );
      
      // Form animation
      gsap.fromTo(
        formRef.current,
        { x: isRTL ? -40 : 40, opacity: 0, y: 20 },
        {
          x: 0,
          opacity: 1,
          y: 0,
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
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'residential',
      message: '',
    });
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  
  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="relative py-24 bg-[#111111] geometric-pattern-dark"
    >
      <div className="section-padding">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          {/* Left Column - Info */}
          <div 
            ref={leftRef}
            className={`${isRTL ? 'text-right' : 'text-left'}`}
          >
            <h2 className={`font-heading-en text-[clamp(34px,4vw,52px)] font-semibold text-[#F6F6F6] leading-tight mb-6 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
              {t('contact.title')}
            </h2>
            
            <p className={`font-body-en text-lg text-[#6E6E6E] mb-12 ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
              {t('contact.subtitle')}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-6 mb-12">
              <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 flex items-center justify-center border border-[#F6F6F6]/20">
                  <Phone size={20} className="text-[#C9A96A]" strokeWidth={1.5} />
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <span className="font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] block mb-1">
                    {t('contact.info.phone')}
                  </span>
                  <a href="tel:+201066661417" className="font-body-en text-[#F6F6F6] hover:text-[#C9A96A] transition-colors">
                    +20 10 66661417
                  </a>
                </div>
              </div>
              
              <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 flex items-center justify-center border border-[#F6F6F6]/20">
                  <Mail size={20} className="text-[#C9A96A]" strokeWidth={1.5} />
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <span className="font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] block mb-1">
                    {t('contact.info.email')}
                  </span>
                  <a href="mailto:hello@amrkhaledbahaj.com" className="font-body-en text-[#F6F6F6] hover:text-[#C9A96A] transition-colors">
                    hello@amrkhaledbahaj.com
                  </a>
                </div>
              </div>
              
              <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 flex items-center justify-center border border-[#F6F6F6]/20">
                  <MapPin size={20} className="text-[#C9A96A]" strokeWidth={1.5} />
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <span className="font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] block mb-1">
                    {t('contact.info.location')}
                  </span>
                  <span className="font-body-en text-[#F6F6F6]">
                    {t('location.cairo')}, Egypt
                  </span>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <span className="font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] block mb-4">
                {t('contact.info.follow')}
              </span>
              <div className={`flex gap-4 ${isRTL ? 'justify-start' : ''}`}>
                <a 
                  href="https://www.instagram.com/amr_bahaj" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center border border-[#F6F6F6]/20 hover:border-[#C9A96A] hover:bg-[#C9A96A]/10 transition-all duration-300"
                >
                  <Instagram size={20} className="text-[#F6F6F6]" strokeWidth={1.5} />
                </a>
                <a 
                  href="https://www.facebook.com/share/1CL61prs6r/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center border border-[#F6F6F6]/20 hover:border-[#C9A96A] hover:bg-[#C9A96A]/10 transition-all duration-300"
                >
                  <Facebook size={20} className="text-[#F6F6F6]" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
          
          {/* Right Column - Form */}
          <div 
            ref={formRef}
            className="bg-[#1A1A1A] border border-[#F6F6F6]/10 p-8 md:p-10"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 flex items-center justify-center bg-[#C9A96A]/20 mb-6">
                  <Send size={28} className="text-[#C9A96A]" />
                </div>
                <h3 className={`font-heading-en text-2xl font-semibold text-[#F6F6F6] mb-3 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}>
                  {isRTL ? 'تم الإرسال بنجاح!' : 'Message Sent!'}
                </h3>
                <p className={`font-body-en text-[#6E6E6E] ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
                  {isRTL ? 'سنقوم بالرد عليك في غضون يومي عمل.' : 'We\'ll get back to you within two business days.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className={`block font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full bg-transparent border border-[#F6F6F6]/20 px-4 py-3 text-[#F6F6F6] font-body-en focus:border-[#C9A96A] focus:outline-none transition-colors ${isRTL ? 'text-right font-body-ar' : 'text-left font-body-en'}`}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      {t('contact.form.email')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={`w-full bg-transparent border border-[#F6F6F6]/20 px-4 py-3 text-[#F6F6F6] font-body-en focus:border-[#C9A96A] focus:outline-none transition-colors ${isRTL ? 'text-right font-body-ar' : 'text-left font-body-en'}`}
                    />
                  </div>
                  <div>
                    <label className={`block font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full bg-transparent border border-[#F6F6F6]/20 px-4 py-3 text-[#F6F6F6] font-body-en focus:border-[#C9A96A] focus:outline-none transition-colors ${isRTL ? 'text-right font-body-ar' : 'text-left font-body-en'}`}
                    />
                  </div>
                </div>
                
                <div>
                  <label className={`block font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('contact.form.projectType')}
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`w-full bg-[#1A1A1A] border border-[#F6F6F6]/20 px-4 py-3 text-[#F6F6F6] font-body-en focus:border-[#C9A96A] focus:outline-none transition-colors ${isRTL ? 'text-right font-body-ar' : 'text-left font-body-en'}`}
                  >
                    <option value="residential">{t('contact.form.residential')}</option>
                    <option value="commercial">{t('contact.form.commercial')}</option>
                    <option value="other">{t('contact.form.other')}</option>
                  </select>
                </div>
                
                <div>
                  <label className={`block font-mono-en text-xs tracking-[0.15em] text-[#6E6E6E] mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    className={`w-full bg-transparent border border-[#F6F6F6]/20 px-4 py-3 text-[#F6F6F6] font-body-en focus:border-[#C9A96A] focus:outline-none transition-colors resize-none ${isRTL ? 'text-right font-body-ar' : 'text-left font-body-en'}`}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-accent flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-[#111111]/30 border-t-[#111111] rounded-full animate-spin" />
                  ) : (
                    <>
                      {t('contact.form.submit')}
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
