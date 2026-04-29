import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AppProvider, useAppContext } from "./context/AppContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Toaster } from "sonner";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import logoImg from "../imports/Fichier_3.png";

function SyncPreferences() {
  const { profile } = useAuth();
  const { syncFromProfile } = useAppContext();
  useEffect(() => {
    if (profile) syncFromProfile(profile);
  }, [profile]);
  return null;
}

function AppContent() {
  const { theme } = useAppContext();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <SyncPreferences />
      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen key="splash" theme={theme} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <RouterProvider router={router} />
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster position="top-center" theme={theme === "dark" ? "dark" : "light"} />
    </>
  );
}

function SplashScreen({ theme }: { theme: "light" | "dark" }) {
  const dark = theme === "dark";

  return (
    <motion.div
      key="splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6 ${
        dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className={`mb-6 rounded-[2rem] p-5 shadow-2xl ${dark ? "bg-gray-800" : "bg-gray-50"}`}>
          <img src={logoImg} alt="Xolal JOJ" className="h-20 w-auto" />
        </div>

        <h1 className="text-3xl font-black tracking-tight">
          Xolal <span className="text-orange-500">JOJ</span>
        </h1>
        <p className={`mt-2 text-sm font-bold ${dark ? "text-gray-400" : "text-gray-500"}`}>
          Dakar 2026
        </p>

        <div className="mt-8 flex items-center gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ y: [0, -8, 0], opacity: [0.45, 1, 0.45] }}
              transition={{ repeat: Infinity, duration: 0.9, delay: dot * 0.15 }}
              className="h-2.5 w-2.5 rounded-full bg-green-500"
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
