import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string | string[];
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
}

const translations = {
  en: {
    // Navigation
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.startProject': 'Start a Project',
    
    // Hero
    'hero.label': 'INTERIOR DESIGN STUDIO',
    'hero.headline': 'Designing Spaces That Inspire',
    'hero.subheadline': 'Modern interior design for homes, cafés, offices, and commercial spaces.',
    'hero.cta.primary': 'View Projects',
    'hero.cta.secondary': 'Start a project',
    
    // Projects
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'A selection of our finest interior design work',
    'projects.viewAll': 'View All Projects',
    'projects.livingRoom': 'Living Room Design',
    'projects.bedroom': 'Bedroom Design',
    'projects.kitchen': 'Kitchen Design',
    'projects.dining': 'Dining Room Design',
    'projects.office': 'Home Office Design',
    'projects.cafe': 'Café Interior Design',
    'projects.explore': 'Explore the concept',
    'projects.seeDetails': 'See the details',
    'projects.viewLayout': 'View the layout',
    'projects.exploreSpace': 'Explore the space',
    'projects.seePlan': 'See the plan',
    'projects.viewConcept': 'View the concept',
    'projects.residential': 'Residential',
    'projects.commercial': 'Commercial',
    
    // Project descriptions
    'projects.livingDesc': 'A calm, cohesive living space built around natural light, clean lines, and materials that age beautifully.',
    'projects.bedroomDesc': 'A quiet retreat with warm neutrals, soft textures, and lighting designed to wind the day down.',
    'projects.kitchenDesc': 'Clean cabinetry, durable surfaces, and lighting that shifts from prep to party without losing warmth.',
    'projects.diningDesc': 'A layout that hosts effortlessly—materials, proportion, and light tuned for long evenings.',
    'projects.officeDesc': 'A workspace that reduces noise—visual and physical—so you can think clearly and move freely.',
    'projects.cafeDesc': 'A brand-forward space designed for rhythm: fast mornings, slow afternoons, and memorable evenings.',
    
    // Locations
    'location.cairo': 'Cairo',
    'location.newCairo': 'New Cairo',
    'location.sheikhZayed': 'Sheikh Zayed',
    'location.sixthOctober': '6th of October',
    'location.alexandria': 'Alexandria',
    
    // Services
    'services.title': 'Services',
    'services.subtitle': 'From concept to completion—clear, collaborative, and built to last.',
    'services.residential': 'Residential Design',
    'services.residentialDesc': 'Complete interior design solutions for homes, apartments, and villas tailored to your lifestyle.',
    'services.commercial': 'Commercial Design',
    'services.commercialDesc': 'Strategic design for offices, retail spaces, restaurants, and hospitality venues.',
    'services.planning': 'Space Planning',
    'services.planningDesc': 'Optimized layouts that maximize functionality and flow for any space.',
    'services.visualization': '3D Visualization',
    'services.visualizationDesc': 'Photorealistic renders that bring your project to life before construction begins.',
    'services.materials': 'Material & Furniture Selection',
    'services.materialsDesc': 'Curated selection of premium materials, finishes, and furnishings.',
    'services.coordination': 'Project Coordination',
    'services.coordinationDesc': 'End-to-end management ensuring seamless execution of your design vision.',
    
    // Process
    'process.title': 'Our Process',
    'process.discover': 'Discover',
    'process.discoverDesc': 'We map your goals, site constraints, and budget.',
    'process.concept': 'Concept',
    'process.conceptDesc': 'Layouts, mood, and material direction.',
    'process.design': 'Design',
    'process.designDesc': 'Detailed drawings, specs, and visuals.',
    'process.deliver': 'Deliver',
    'process.deliverDesc': 'Coordination, handover, and final styling.',
    
    // About
    'about.title': 'About Amr',
    'about.subtitle': 'Creating spaces that tell your story',
    'about.paragraph1': 'Amr Khaled Bahaj is an interior designer based in Cairo, Egypt, specializing in modern, functional, and elegant spaces. With a keen eye for detail and a passion for creating environments that enhance daily life, Amr approaches each project as a unique opportunity to blend aesthetics with practicality.',
    'about.paragraph2': 'His design philosophy centers on the belief that great spaces should feel effortless—where every element serves a purpose and contributes to a cohesive whole. From residential homes to commercial venues, Amr brings the same level of dedication and creativity to every project.',
    'about.paragraph3': 'With experience spanning residential, commercial, and hospitality design, Amr has developed a signature style that balances contemporary trends with timeless elegance. His work is characterized by clean lines, thoughtful material selections, and a harmonious color palette.',
    'about.cta': 'Get in Touch',
    
    // Contact
    'contact.title': "Let's Build Your Next Space",
    'contact.subtitle': 'Tell us what you\'re planning. We\'ll respond within two business days.',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.phone': 'Phone',
    'contact.form.projectType': 'Project Type',
    'contact.form.message': 'Project Details',
    'contact.form.submit': 'Send Inquiry',
    'contact.form.residential': 'Residential',
    'contact.form.commercial': 'Commercial',
    'contact.form.other': 'Other',
    'contact.info.title': 'Contact Information',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.location': 'Location',
    'contact.info.follow': 'Follow Us',
    
    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.tagline': 'Designing spaces that inspire.',
    
    // Portfolio Page
    'portfolio.title': 'Our Portfolio',
    'portfolio.subtitle': 'Explore our collection of thoughtfully designed spaces',
    'portfolio.filter.all': 'All Projects',
    'portfolio.filter.residential': 'Residential',
    'portfolio.filter.commercial': 'Commercial',
    
    // Services Page
    'services.page.title': 'Our Services',
    'services.page.subtitle': 'Comprehensive interior design solutions tailored to your needs',
    'services.cta': 'Start Your Project',
    
    // About Page
    'about.page.title': 'About Amr Khaled Bahaj',
    'about.page.subtitle': 'Passionate about creating spaces that inspire and elevate daily life',
    'about.experience': 'Years of Experience',
    'about.projects': 'Projects Completed',
    'about.clients': 'Happy Clients',
    'about.awards': 'Design Awards',
  },
  ar: {
    // Navigation
    'nav.work': 'أعمالنا',
    'nav.services': 'خدماتنا',
    'nav.about': 'عنّا',
    'nav.contact': 'تواصل',
    'nav.startProject': 'ابدأ مشروعاً',
    
    // Hero
    'hero.label': 'استوديو التصميم الداخلي',
    'hero.headline': 'تصميم مساحات تلهم الحياة',
    'hero.subheadline': 'حلول تصميم داخلي عصرية للمنازل والكافيهات والمكاتب والمساحات التجارية.',
    'hero.cta.primary': 'عرض المشاريع',
    'hero.cta.secondary': 'ابدأ مشروعاً',
    
    // Projects
    'projects.title': 'مشاريع مميزة',
    'projects.subtitle': 'مجموعة من أرقى أعمال التصميم الداخلي',
    'projects.viewAll': 'عرض جميع المشاريع',
    'projects.livingRoom': 'تصميم غرفة المعيشة',
    'projects.bedroom': 'تصميم غرفة النوم',
    'projects.kitchen': 'تصميم المطبخ',
    'projects.dining': 'تصميم غرفة الطعام',
    'projects.office': 'تصميم المكتب المنزلي',
    'projects.cafe': 'تصميم داخلي للكافيه',
    'projects.explore': 'استكشف المفهوم',
    'projects.seeDetails': 'شاهد التفاصيل',
    'projects.viewLayout': 'عرض التخطيط',
    'projects.exploreSpace': 'استكشف المساحة',
    'projects.seePlan': 'شاهد المخطط',
    'projects.viewConcept': 'عرض المفهوم',
    'projects.residential': 'سكني',
    'projects.commercial': 'تجاري',
    
    // Project descriptions
    'projects.livingDesc': 'مساحة معيشة هادئة ومتماسكة تدور حول الضوء الطبيعي والخطوط النظيفة والمواد التي تتجمل مع الزمن.',
    'projects.bedroomDesc': 'ملاذ هادئ بألوان محايدة دافئة وقوام ناعم وإضاءة مصممة لإنهاء اليوم بسلام.',
    'projects.kitchenDesc': 'خزائن نظيفة وأسطح متينة وإضاءة تنتقل من التحضير إلى الاستضافة دون فقدان الدفء.',
    'projects.diningDesc': 'تخطيط يستضيف بسهولة—مواد وتناسب وضوء مضبوط للأمسيات الطويلة.',
    'projects.officeDesc': 'مساحة عمل تقلل الضوضاء—البصرية والفيزيائية—للتفكير بوضوء والحرية في الحركة.',
    'projects.cafeDesc': 'مساحة موجهة نحو العلامة التجارية مصممة للإيقاع: صباحات سريعة وأبطأ وأمسيات لا تُنسى.',
    
    // Locations
    'location.cairo': 'القاهرة',
    'location.newCairo': 'القاهرة الجديدة',
    'location.sheikhZayed': 'الشيخ زايد',
    'location.sixthOctober': 'أكتوبر',
    'location.alexandria': 'الإسكندرية',
    
    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'من الفكرة إلى التنفيذ—واضح وتعاوني ومبني ليبقى.',
    'services.residential': 'التصميم السكني',
    'services.residentialDesc': 'حلول تصميم داخلي كاملة للمنازل والشقق والفيلات المصممة حسب أسلوب حياتك.',
    'services.commercial': 'التصميم التجاري',
    'services.commercialDesc': 'تصميم استراتيجي للمكاتب ومساحات البيع والمطاعم ومنشآت الضيافة.',
    'services.planning': 'تخطيط المساحات',
    'services.planningDesc': 'تخطيطات مُحسّنة لتعظيم الوظائف والتدفق لأي مساحة.',
    'services.visualization': 'التصور ثلاثي الأبعاد',
    'services.visualizationDesc': 'تصييرات واقعية تجعل مشروعك حياً قبل أن يبدأ البناء.',
    'services.materials': 'اختيار المواد والأثاث',
    'services.materialsDesc': 'اختيار منسق من المواد والتشطيبات والأثاث الفاخر.',
    'services.coordination': 'تنسيق المشاريع',
    'services.coordinationDesc': 'إدارة شاملة تضمن تنفيذ رؤية التصميم بسلاسة.',
    
    // Process
    'process.title': 'عمليتنا',
    'process.discover': 'اكتشاف',
    'process.discoverDesc': 'نحدد أهدافك وقيود الموقع والميزانية.',
    'process.concept': 'مفهوم',
    'process.conceptDesc': 'التخطيطات والمزاج واتجاه المواد.',
    'process.design': 'تصميم',
    'process.designDesc': 'رسومات تفصيلية ومواصفات وتصورات.',
    'process.deliver': 'تسليم',
    'process.deliverDesc': 'تنسيق وتسليم وتنسيق نهائي.',
    
    // About
    'about.title': 'عن عمرو',
    'about.subtitle': 'خلق مساحات تحكي قصتك',
    'about.paragraph1': 'عمرو خالد بهج هو مصمم داخلي مقيم في القاهرة، مصر، متخصص في المساحات العصرية والعملية والأنيقة. بعين حريصة على التفاصيل وشغف بخلق بيئات تعزز الحياة اليومية، يقترب عمرو من كل مشروع كفرصة فريدة لدمج الجماليات مع العملية.',
    'about.paragraph2': 'تدور فلسفة التصميم الخاصة به حول الاعتقاد بأن المساحات الرائعة يجب أن تشعر بالسهولة—حيث يخدم كل عنصر غرضاً ويساهم في كلية متماسكة. من المنازل السكنية إلى الأماكن التجارية، يجلب عمرو نفس المستوى من التفاني والإبداع لكل مشروع.',
    'about.paragraph3': 'مع خبرة تمتد عبر التصميم السكني والتجاري والضيافة، طور عمرو أسلوباً مميزاً يوازن بين الاتجاهات المعاصرة والأناقة الخالدة. يتميز عمله بالخطوط النظيفة واختيارات المواد المدروسة واللوحة اللونية المتناغمة.',
    'about.cta': 'تواصل معنا',
    
    // Contact
    'contact.title': 'لنبنِ مساحتك القادمة',
    'contact.subtitle': 'أخبرنا بما تخطط له. سوف نرد في غضون يومي عمل.',
    'contact.form.name': 'الاسم',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'الهاتف',
    'contact.form.projectType': 'نوع المشروع',
    'contact.form.message': 'تفاصيل المشروع',
    'contact.form.submit': 'إرسال الاستفسار',
    'contact.form.residential': 'سكني',
    'contact.form.commercial': 'تجاري',
    'contact.form.other': 'آخر',
    'contact.info.title': 'معلومات التواصل',
    'contact.info.phone': 'الهاتف',
    'contact.info.email': 'البريد الإلكتروني',
    'contact.info.location': 'الموقع',
    'contact.info.follow': 'تابعنا',
    
    // Footer
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.tagline': 'تصميم مساحات تلهم الحياة.',
    
    // Portfolio Page
    'portfolio.title': 'معرض أعمالنا',
    'portfolio.subtitle': 'استكشف مجموعتنا من المساحات المصممة بعناية',
    'portfolio.filter.all': 'جميع المشاريع',
    'portfolio.filter.residential': 'سكني',
    'portfolio.filter.commercial': 'تجاري',
    
    // Services Page
    'services.page.title': 'خدماتنا',
    'services.page.subtitle': 'حلول تصميم داخلي شاملة مصممة حسب احتياجاتك',
    'services.cta': 'ابدأ مشروعك',
    
    // About Page
    'about.page.title': 'عن عمرو خالد بهج',
    'about.page.subtitle': 'شغوف بخلق مساحات تلهم وترقي بالحياة اليومية',
    'about.experience': 'سنوات الخبرة',
    'about.projects': 'مشروع مكتمل',
    'about.clients': 'عميل سعيد',
    'about.awards': 'جائزة تصميم',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  
  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
      setLanguageState(savedLang);
    }
  }, []);
  
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };
  
  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
  };
  
  const t = (key: string): string | string[] => {
    const translation = translations[language][key as keyof typeof translations.en];
    return translation || key;
  };
  
  const dir = language === 'ar' ? 'rtl' : 'ltr';
  const isRTL = language === 'ar';
  
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [language, dir]);
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, dir, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
