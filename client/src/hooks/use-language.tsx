import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.greeting': "Hi, I'm",
    'hero.description': "I'm a web developer who builds clean, useful, and easy-to-use websites.",
    'hero.cta.work': 'View My Work',
    'hero.cta.contact': 'Get In Touch',
    
    // About Section
    'about.title': 'About Me',
    'about.subtitle': 'About',
    'about.heading': 'About',
    'about.description': "I'm a computer science student at USTHB with a passion for web development and building useful, modern applications.",
    
    // Projects Section
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'A showcase of my recent work and creative solutions',
    'projects.pharma.title': 'Pharma Digital',
    'projects.pharma.description': 'A comprehensive digital platform helping patients easily find and locate medications across different pharmacies',
    'projects.fitness.title': 'Fitness City',
    'projects.fitness.description': 'Modern gym website showcasing services, membership plans, and facilities with responsive design',
    'projects.coming_soon': 'Coming Soon',
    'projects.live_demo': 'Live Demo',
    'projects.view_all': 'View All Projects →',
    
    // Skills Section
    'skills.title': 'Skills & Technologies',
    'skills.subtitle': 'The tools and technologies I use to bring ideas to life',
    'skills.frontend': 'Frontend Development',
    'skills.frontend.desc': 'Creating responsive, interactive user interfaces with modern frameworks and best practices',
    'skills.backend': 'Backend Development',
    'skills.backend.desc': 'Building scalable APIs and server-side applications with robust architecture',
    
    // Contact Section
    'contact.title': 'Get In Touch',
    'contact.subtitle': "Have a project in mind or want to collaborate? I'd love to hear from you!",
    'contact.connect': "Let's Connect",
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.form.name': 'Full Name',
    'contact.form.name.placeholder': 'Your Name',
    'contact.form.email': 'Email Address',
    'contact.form.email.placeholder': 'your.email@example.com',
    'contact.form.subject': 'Subject',
    'contact.form.subject.placeholder': 'Project Discussion',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder': 'Tell me about your project...',
    'contact.form.submit': 'Send Message',
    'contact.form.sending': 'Sending...',
    
    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À Propos',
    'nav.projects': 'Projets',
    'nav.skills': 'Compétences',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.greeting': 'Salut, je suis',
    'hero.description': "Je suis un développeur web qui crée des sites web propres, utiles et faciles à utiliser.",
    'hero.cta.work': 'Voir Mon Travail',
    'hero.cta.contact': 'Me Contacter',
    
    // About Section
    'about.title': 'À Propos de Moi',
    'about.subtitle': 'À Propos',
    'about.heading': 'À Propos',
    'about.description': "Je suis étudiant en informatique à l'USTHB avec une passion pour le développement web et la création d'applications modernes et utiles.",
    
    // Projects Section
    'projects.title': 'Projets en Vedette',
    'projects.subtitle': 'Une vitrine de mon travail récent et de mes solutions créatives',
    'projects.pharma.title': 'Pharma Digital',
    'projects.pharma.description': 'Une plateforme numérique complète aidant les patients à trouver et localiser facilement les médicaments dans différentes pharmacies',
    'projects.fitness.title': 'Fitness City',
    'projects.fitness.description': 'Site web moderne de gym présentant les services, plans d\'adhésion et installations avec un design responsive',
    'projects.coming_soon': 'Bientôt Disponible',
    'projects.live_demo': 'Démo Live',
    'projects.view_all': 'Voir Tous les Projets →',
    
    // Skills Section
    'skills.title': 'Compétences & Technologies',
    'skills.subtitle': 'Les outils et technologies que j\'utilise pour donner vie aux idées',
    'skills.frontend': 'Développement Frontend',
    'skills.frontend.desc': 'Création d\'interfaces utilisateur responsives et interactives avec des frameworks modernes et les meilleures pratiques',
    'skills.backend': 'Développement Backend',
    'skills.backend.desc': 'Construction d\'APIs évolutives et d\'applications côté serveur avec une architecture robuste',
    
    // Contact Section
    'contact.title': 'Contactez-Moi',
    'contact.subtitle': 'Vous avez un projet en tête ou souhaitez collaborer ? J\'aimerais vous entendre !',
    'contact.connect': 'Restons Connectés',
    'contact.email': 'Email',
    'contact.phone': 'Téléphone',
    'contact.location': 'Localisation',
    'contact.form.name': 'Nom Complet',
    'contact.form.name.placeholder': 'Votre Nom',
    'contact.form.email': 'Adresse Email',
    'contact.form.email.placeholder': 'votre.email@exemple.com',
    'contact.form.subject': 'Sujet',
    'contact.form.subject.placeholder': 'Discussion de Projet',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder': 'Parlez-moi de votre projet...',
    'contact.form.submit': 'Envoyer le Message',
    'contact.form.sending': 'Envoi...',
    
    // Footer
    'footer.rights': 'Tous droits réservés.',
    'footer.privacy': 'Politique de Confidentialité',
    'footer.terms': 'Conditions d\'Utilisation',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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