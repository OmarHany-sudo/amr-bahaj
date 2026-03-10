import { useLanguage } from '@/context/LanguageContext';
import { Instagram, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const { t, isRTL } = useLanguage();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return (
    <footer className="relative py-12 bg-[#111111] border-t border-[#F6F6F6]/10">
      <div className="section-padding">
        <div className={`flex flex-col md:flex-row items-center justify-between gap-6 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
          {/* Logo & Tagline */}
          <div className={`text-center md:text-left ${isRTL ? 'md:text-right' : ''}`}>
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className={`font-heading-en text-xl font-semibold text-[#F6F6F6] hover:text-[#C9A96A] transition-colors block mb-2 ${isRTL ? 'font-heading-ar' : 'font-heading-en'}`}
            >
              Amr Khaled Bahaj
            </a>
            <p className={`font-body-en text-sm text-[#6E6E6E] ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
              {t('footer.tagline')}
            </p>
          </div>
          
          {/* Social Links */}
          <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <a 
              href="https://www.instagram.com/amr_bahaj" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-[#F6F6F6]/20 hover:border-[#C9A96A] hover:bg-[#C9A96A]/10 transition-all duration-300"
            >
              <Instagram size={18} className="text-[#F6F6F6]" strokeWidth={1.5} />
            </a>
            <a 
              href="https://www.facebook.com/share/1CL61prs6r/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-[#F6F6F6]/20 hover:border-[#C9A96A] hover:bg-[#C9A96A]/10 transition-all duration-300"
            >
              <Facebook size={18} className="text-[#F6F6F6]" strokeWidth={1.5} />
            </a>
          </div>
          
          {/* Copyright & Back to Top */}
          <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <span className={`font-body-en text-xs text-[#6E6E6E] ${isRTL ? 'font-body-ar' : 'font-body-en'}`}>
              © {new Date().getFullYear()} {t('footer.rights')}
            </span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 flex items-center justify-center border border-[#F6F6F6]/20 hover:border-[#C9A96A] hover:bg-[#C9A96A]/10 transition-all duration-300"
            >
              <ArrowUp size={18} className="text-[#F6F6F6]" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
