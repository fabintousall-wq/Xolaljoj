import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Countdown } from "../components/Countdown";
import { StadiumCard } from "../components/StadiumCard";
import { useAppContext } from "../context/AppContext";
import { translations } from "../utils/i18n";
import { ArrowRight, Star, Bell, Timer, Waves, CircleDot, Shield, Activity } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router";
import { useNotification } from "../hooks/useNotification";
import { stadiums } from "../../data/stadiums";

const featuredSports: { id: number; name: string; Icon: LucideIcon; color: string }[] = [
  { id: 1, name: "Athlétisme", Icon: Timer,     color: "bg-red-500" },
  { id: 2, name: "Natation",   Icon: Waves,     color: "bg-blue-500" },
  { id: 3, name: "Basketball", Icon: CircleDot, color: "bg-orange-500" },
  { id: 4, name: "Football",   Icon: CircleDot, color: "bg-green-500" },
  { id: 5, name: "Judo",       Icon: Shield,    color: "bg-gray-800" },
  { id: 6, name: "Tennis",     Icon: Activity,  color: "bg-yellow-500" },
];

export const Home = () => {
  const { theme, language, notificationsEnabled } = useAppContext();
  const t = translations[language];
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  useEffect(() => {
    if (!notificationsEnabled) return;
    
    // Simulate real-time notification after 5 seconds
    const timer = setTimeout(() => {
      showNotification("ALERTE URGENCE", {
        description: "Changement d'accès au Stade Iba Mar Diop en raison de forte affluence. Suivez la ligne B.",
        type: "urgent",
        action: {
          label: "Voir Carte",
          onClick: () => navigate("/map")
        },
        duration: 10000,
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, [notificationsEnabled, navigate]);

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Hero Section */}
      <section className="relative h-80 md:h-[32rem] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1758061329486-4f7b4a09d77d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5lZ2FsJTIwZGFrYXIlMjBjaXR5fGVufDF8fHx8MTc3NzMwNDE4Mnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Dakar City"
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${theme === "dark" ? "bg-black/70" : "bg-gradient-to-t from-gray-50/90 via-black/30 to-black/60"}`} />
        </div>
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-6xl font-black text-white mb-2 drop-shadow-xl">
              DAKAR <span className="text-orange-500">2026</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 font-semibold max-w-2xl mx-auto">
              Jeux Olympiques de la Jeunesse
            </p>
          </motion.div>
          <Countdown />
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 w-full flex flex-col gap-8">
        
        {/* Stades JOJ 2026 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-2xl font-black uppercase tracking-tight ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              Stades JOJ 2026
            </h2>
            <button onClick={() => navigate("/stades")} className="text-orange-500 font-bold text-sm hover:underline flex items-center gap-1">
              Voir tout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
            {stadiums.map(s => (
              <StadiumCard key={s.id} stadium={s} compact dark={theme === "dark"} />
            ))}
          </div>
        </section>

        {/* Assistant Banner */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className={`relative overflow-hidden rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 cursor-pointer shadow-lg
            ${theme === "dark" ? "bg-gradient-to-r from-green-900/40 to-orange-900/40 border border-white/5" : "bg-gradient-to-r from-green-50 to-orange-50 border border-gray-100"}
          `}
          onClick={() => navigate("/profile")} // Just routing to profile for premium teaser
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-orange-500 flex items-center justify-center shadow-inner">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                Passez au Premium
              </h3>
              <p className={`text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                Notifications avancées, recommandations intelligentes.
              </p>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            Découvrir <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

        {/* Featured Sports */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-2xl font-black uppercase tracking-tight ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              {t.featured_sports}
            </h2>
            <button onClick={() => navigate("/schedule")} className="text-orange-500 font-bold text-sm hover:underline flex items-center gap-1">
              Voir tout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {featuredSports.map((sport, index) => (
              <motion.div
                key={sport.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`p-4 rounded-3xl flex flex-col items-center justify-center gap-3 cursor-pointer border shadow-sm
                  ${theme === "dark" ? "bg-gray-800 border-gray-700 hover:bg-gray-700" : "bg-white border-gray-100 hover:shadow-md"}
                `}
                onClick={() => navigate("/schedule")}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner ${sport.color} text-white`}>
                  <sport.Icon className="w-8 h-8" />
                </div>
                <span className={`font-bold ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
                  {sport.name}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Latest News / Notifications */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Bell className="w-6 h-6 text-green-500" />
            <h2 className={`text-2xl font-black uppercase tracking-tight ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              Dernières Infos
            </h2>
          </div>
          <div className={`p-5 rounded-3xl border-l-4 border-l-orange-500 shadow-sm
            ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}
          `}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-orange-500 mb-1 block">Il y a 10 minutes</span>
                <h3 className={`font-bold text-lg mb-1 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  Cérémonie d'ouverture : Les billets sont disponibles !
                </h3>
                <p className={`text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  Réservez dès maintenant votre place pour la cérémonie d'ouverture au Stade Abdoulaye Wade.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
