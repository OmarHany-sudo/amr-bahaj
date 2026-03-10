import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks = [
    { href: '#work', label: t('nav.work') },
    { href: '#services', label: t('nav.services') },
    { href: '#about', label: t('nav.about') },
    { href: '#contact', label: t('nav.contact') },
  ];
  
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };
  
  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#F6F6F6]/95 backdrop-blur-md shadow-sm' 
            : 'bg-transparent'
        }`}
      >
        <div className="section-padding py-5 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            className={`font-heading-en text-xl md:text-2xl font-semibold text-[#111111] tracking-tight hover:text-[#C9A96A] transition-colors ${
              isRTL ? 'font-heading-ar' : 'font-heading-en'
            }`}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Amr Khaled Bahaj
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={`text-sm font-medium text-[#111111] hover:text-[#C9A96A] transition-colors relative group ${
                  isRTL ? 'font-body-ar' : 'font-body-en'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A96A] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>
          
          {/* Right Side: Language + CTA */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#C9A96A] transition-colors"
            >
              <span className={`${language === 'en' ? 'text-[#C9A96A]' : ''}`}>EN</span>
              <span className="text-[#6E6E6E]">/</span>
              <span className={`${language === 'ar' ? 'text-[#C9A96A]' : ''}`}>AR</span>
            </button>
            
            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('#contact')}
              className="btn-primary text-sm"
            >
              {t('nav.startProject')}
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#111111] hover:text-[#C9A96A] transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 bg-[#F6F6F6] transition-transform duration-500 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : isRTL ? 'translate-x-full' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className={`text-2xl font-medium text-[#111111] hover:text-[#C9A96A] transition-colors ${
                isRTL ? 'font-body-ar' : 'font-body-en'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          {/* Language Switcher Mobile */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-3 text-lg font-medium text-[#111111] mt-4"
          >
            <span className={`${language === 'en' ? 'text-[#C9A96A]' : ''}`}>English</span>
            <span className="text-[#6E6E6E]">|</span>
            <span className={`${language === 'ar' ? 'text-[#C9A96A]' : ''}`}>العربية</span>
          </button>
          
          {/* CTA Mobile */}
          <button
            onClick={() => scrollToSection('#contact')}
            className="btn-primary mt-4"
          >
            {t('nav.startProject')}
          </button>
        </div>
      </div>
    </>
  );
}
