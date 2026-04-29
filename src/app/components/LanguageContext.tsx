import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en' | 'wo';

interface Translations {
  [key: string]: {
    fr: string;
    en: string;
    wo: string;
  };
}

const translations: Translations = {
  home: { fr: 'Accueil', en: 'Home', wo: 'Kër' },
  program: { fr: 'Programme', en: 'Program', wo: 'Njàngum' },
  tickets: { fr: 'Billets', en: 'Tickets', wo: 'Bilet' },
  map: { fr: 'Carte', en: 'Map', wo: 'Kart' },
  athletes: { fr: 'Athlètes', en: 'Athletes', wo: 'Njëkk' },
  profile: { fr: 'Profil', en: 'Profile', wo: 'Profil' },
  countdown: { fr: 'Compte à rebours', en: 'Countdown', wo: 'Xel' },
  days: { fr: 'Jours', en: 'Days', wo: 'Bés' },
  hours: { fr: 'Heures', en: 'Hours', wo: 'Waxtu' },
  minutes: { fr: 'Minutes', en: 'Minutes', wo: 'Simili' },
  seconds: { fr: 'Secondes', en: 'Seconds', wo: 'Segondal' },
  welcome: { fr: 'Bienvenue aux JOJ Dakar 2026', en: 'Welcome to YOG Dakar 2026', wo: 'Dalal ak jam ci JOJ Dakar 2026' },
  explore: { fr: 'Explorer', en: 'Explore', wo: 'Xool' },
  quickAccess: { fr: 'Accès Rapide', en: 'Quick Access', wo: 'Yamal Gaaw' },
  filter: { fr: 'Filtrer', en: 'Filter', wo: 'Tëral' },
  sport: { fr: 'Sport', en: 'Sport', wo: 'Sport' },
  date: { fr: 'Date', en: 'Date', wo: 'Bés' },
  location: { fr: 'Lieu', en: 'Location', wo: 'Bërëb' },
  favorites: { fr: 'Favoris', en: 'Favorites', wo: 'Wëy' },
  buyTickets: { fr: 'Acheter des billets', en: 'Buy Tickets', wo: 'Jënd bilet' },
  mobileMoney: { fr: 'Mobile Money', en: 'Mobile Money', wo: 'Mobile Money' },
  card: { fr: 'Carte bancaire', en: 'Credit Card', wo: 'Kart bank' },
  hotels: { fr: 'Hôtels', en: 'Hotels', wo: 'Otel' },
  restaurants: { fr: 'Restaurants', en: 'Restaurants', wo: 'Restoraa' },
  transport: { fr: 'Transport', en: 'Transport', wo: 'Transport' },
  chatbotGreeting: { fr: 'Salut ! Je suis Ayo, ton assistant pour les JOJ Dakar 2026. Comment puis-je t\'aider ?', en: 'Hi! I\'m Ayo, your assistant for YOG Dakar 2026. How can I help you?', wo: 'Salamalekum! Man Ayo la, sama boppam ngir JOJ Dakar 2026. Ndax mën naa la dimali?' },
  askQuestion: { fr: 'Pose ta question...', en: 'Ask your question...', wo: 'Laaj sa làkk...' },
  login: { fr: 'Connexion', en: 'Login', wo: 'Duggal' },
  signup: { fr: 'Inscription', en: 'Sign Up', wo: 'Bind' },
  darkMode: { fr: 'Mode sombre', en: 'Dark Mode', wo: 'Modo bu ñuul' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
