import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "light" | "dark";
type Language = "fr" | "wo" | "en";
const THEME_STORAGE_KEY = "xolal-theme";

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isOffline: boolean;
  toggleOffline: () => void;
  isPremium: boolean;
  setPremium: (status: boolean) => void;
  notificationsEnabled: boolean;
  toggleNotifications: () => void;
  syncFromProfile: (profile: { theme?: string; language?: string; is_premium?: boolean; notifications_enabled?: boolean }) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    return "light";
  });
  const [language, setLanguage] = useState<Language>("fr");
  const [isOffline, setIsOffline] = useState(false);
  const [isPremium, setPremium] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [theme]);

  const setTheme = (t: Theme) => {
    localStorage.setItem(THEME_STORAGE_KEY, t);
    setThemeState(t);
  };
  const toggleTheme = () => {
    setThemeState(prev => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem(THEME_STORAGE_KEY, next);
      return next;
    });
  };
  const toggleOffline = () => setIsOffline(prev => !prev);
  const toggleNotifications = () => setNotificationsEnabled(prev => !prev);

  const syncFromProfile = (profile: { theme?: string; language?: string; is_premium?: boolean; notifications_enabled?: boolean }) => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (!savedTheme && (profile.theme === "light" || profile.theme === "dark")) {
      setTheme(profile.theme);
    }
    if (profile.language === "fr" || profile.language === "en" || profile.language === "wo") setLanguage(profile.language);
    if (typeof profile.is_premium === "boolean") setPremium(profile.is_premium);
    if (typeof profile.notifications_enabled === "boolean") setNotificationsEnabled(profile.notifications_enabled);
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, setTheme, language, setLanguage, isOffline, toggleOffline, isPremium, setPremium, notificationsEnabled, toggleNotifications, syncFromProfile }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error("useAppContext must be used within an AppProvider");
  return context;
};
