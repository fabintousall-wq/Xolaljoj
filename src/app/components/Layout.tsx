import React from "react";
import logoImg from "../../imports/Fichier_3.png";
import { Outlet, NavLink, useLocation } from "react-router";
import { Home, Calendar, Ticket, Map as MapIcon, Bed, User, Moon, Sun, Globe, WifiOff } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { translations } from "../utils/i18n";
import { AyoChatbot } from "./AyoChatbot";
import { FloatingActionButtons } from "./FloatingActionButtons";
import { motion, AnimatePresence } from "motion/react";

export const Layout = () => {
  const { theme, toggleTheme, language, setLanguage, isOffline, toggleOffline } = useAppContext();
  const t = translations[language];
  const location = useLocation();

  const navItems = [
    { path: "/", icon: <Home className="w-6 h-6" />, label: t.home },
    { path: "/schedule", icon: <Calendar className="w-6 h-6" />, label: t.schedule },
    { path: "/tickets", icon: <Ticket className="w-6 h-6" />, label: t.tickets },
    { path: "/map", icon: <MapIcon className="w-6 h-6" />, label: t.map },
    { path: "/accommodations", icon: <Bed className="w-6 h-6" />, label: t.accommodations },
    { path: "/profile", icon: <User className="w-6 h-6" />, label: t.profile },
  ];

  return (
    <div className={`min-h-screen flex flex-col ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"} font-sans transition-colors duration-300`}>
      {/* Top Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md bg-opacity-80 border-b ${theme === "dark" ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} px-4 py-3 flex items-center justify-end md:justify-between gap-4`}>
        <div className="hidden md:flex items-center">
          <img src={logoImg} alt="Xolal JOJ" className="h-10 w-auto" />
        </div>

        <nav className="hidden md:block">
          <ul className="flex items-center justify-center gap-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
                        : theme === "dark"
                          ? "text-gray-300 hover:bg-white/10 hover:text-white"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`
                  }
                >
                  {React.cloneElement(item.icon, { className: "w-4 h-4" })}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {isOffline && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center text-orange-500 text-xs font-semibold mr-2">
              <WifiOff className="w-4 h-4 mr-1" /> Hors Ligne
            </motion.div>
          )}
          
          <button
            onClick={() => setLanguage(language === "fr" ? "en" : language === "en" ? "wo" : "fr")}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span className="text-sm font-bold uppercase">{language}</span>
          </button>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-6 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Action Buttons (Close & Back to top) */}
      <FloatingActionButtons />

      {/* Floating Chatbot */}
      <AyoChatbot />

      {/* Bottom Navigation for Mobile */}
      <nav className={`fixed bottom-0 w-full md:hidden z-50 border-t backdrop-blur-md bg-opacity-90 ${theme === "dark" ? "bg-gray-900/90 border-gray-800" : "bg-white/90 border-gray-200"}`}>
        <ul className="flex justify-around items-center h-16 max-w-md mx-auto md:max-w-none md:justify-center md:gap-8">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center w-16 h-full transition-all duration-200 ${
                    isActive
                      ? "text-green-500 scale-110"
                      : "text-gray-500 hover:text-green-400"
                  }`
                }
              >
                {item.icon}
                <span className="text-[10px] mt-1 hidden md:block">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
