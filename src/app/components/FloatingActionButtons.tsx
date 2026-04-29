import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router";
import { useAppContext } from "../context/AppContext";

export const FloatingActionButtons = () => {
  const { theme } = useAppContext();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Show "Close" button on specific pages that represent deeper navigation or long lists
  const isDeepPage = ["/schedule", "/tickets", "/accommodations", "/map"].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      // Show back to top button when scrolling down > 300px
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClose = () => {
    navigate(-1); // Go back
  };

  return (
    <div className="fixed bottom-36 right-4 md:bottom-24 md:right-8 z-40 flex flex-col gap-3">
      <AnimatePresence>
        {isDeepPage && (
          <motion.button
            key="close-btn"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleClose}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg border backdrop-blur-md transition-colors
              ${theme === "dark" 
                ? "bg-gray-800/90 border-gray-700 text-gray-300 hover:bg-gray-700 hover:text-white" 
                : "bg-white/90 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }
            `}
            aria-label="Fermer et retourner"
          >
            <X className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg border backdrop-blur-md transition-colors
              ${theme === "dark" 
                ? "bg-gray-800/90 border-gray-700 text-orange-400 hover:bg-gray-700 hover:text-orange-300" 
                : "bg-white/90 border-gray-200 text-orange-500 hover:bg-gray-100 hover:text-orange-600"
              }
            `}
            aria-label="Retour en haut"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
