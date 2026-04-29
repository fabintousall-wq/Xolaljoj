import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { translations } from "../utils/i18n";
import { Calendar, Clock, MapPin, Heart, Search } from "lucide-react";
import { useNotification } from "../hooks/useNotification";

const scheduleData = [
  { id: 1, date: "31 Oct 2026", time: "18:00", sport: "Cérémonie", event: "Ouverture des Jeux", location: "Stade A. Wade", isFav: false, type: "ceremony" },
  { id: 2, date: "1 Nov 2026", time: "09:00", sport: "Natation", event: "100m Nage Libre", location: "Piscine Olympique", isFav: true, type: "sport" },
  { id: 3, date: "1 Nov 2026", time: "14:00", sport: "Basketball", event: "Sénégal vs France (3x3)", location: "Dakar Arena", isFav: false, type: "sport" },
  { id: 4, date: "2 Nov 2026", time: "16:30", sport: "Athlétisme", event: "Finale 100m Hommes", location: "Stade I. Diop", isFav: false, type: "sport" },
  { id: 5, date: "3 Nov 2026", time: "10:00", sport: "Judo", event: "Éliminatoires -60kg", location: "Arena Nationale", isFav: false, type: "sport" },
  { id: 6, date: "4 Nov 2026", time: "11:00", sport: "Tennis", event: "Quarts de Finale", location: "Club Olympique", isFav: true, type: "sport" },
];

export const Schedule = () => {
  const { theme, language, isOffline } = useAppContext();
  const t = translations[language];
  const { showNotification } = useNotification();
  const [activeTab, setActiveTab] = useState<"all" | "favorites">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [events, setEvents] = useState(scheduleData);

  const toggleFavorite = (id: number) => {
    const event = events.find(ev => ev.id === id);
    if (!event) return;
    const willBeFav = !event.isFav;
    setEvents(events.map(ev => ev.id === id ? { ...ev, isFav: willBeFav } : ev));
    if (willBeFav) {
      if (isOffline) {
        showNotification("Ajouté aux favoris", { description: "Mode hors ligne actif", type: "info" });
      } else {
        showNotification("Ajouté aux favoris", { type: "success" });
      }
    } else {
      showNotification("Retiré des favoris", { type: "info" });
    }
  };

  const filteredEvents = events.filter((ev) => {
    if (activeTab === "favorites" && !ev.isFav) return false;
    if (searchQuery) {
      return (
        ev.sport.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.event.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h1 className={`text-3xl md:text-4xl font-black uppercase tracking-tight ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
          {t.schedule}
        </h1>
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2 flex-1 md:max-w-sm border border-gray-200 dark:border-gray-700">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Rechercher un sport..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none flex-1 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500"
          />
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveTab("all")}
          className={`px-6 py-2 rounded-full font-bold text-sm shadow-sm transition-all
            ${activeTab === "all" ? "bg-orange-500 text-white" : (theme === "dark" ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-white text-gray-700 border border-gray-200")}`}
        >
          Tous les événements
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveTab("favorites")}
          className={`px-6 py-2 rounded-full font-bold text-sm shadow-sm transition-all flex items-center gap-2
            ${activeTab === "favorites" ? "bg-red-500 text-white" : (theme === "dark" ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-white text-gray-700 border border-gray-200")}`}
        >
          <Heart className={`w-4 h-4 ${activeTab === "favorites" ? "fill-current" : ""}`} /> Mes Favoris
        </motion.button>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {filteredEvents.map((ev, index) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
              className={`p-5 rounded-3xl border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4
                ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}
                ${ev.type === "ceremony" ? "bg-gradient-to-r from-orange-500/10 to-transparent border-orange-200 dark:border-orange-900" : ""}
              `}
            >
              <div className="flex gap-4 items-start sm:items-center w-full">
                <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center shrink-0 border
                  ${theme === "dark" ? "bg-gray-900 border-gray-700 text-gray-300" : "bg-gray-50 border-gray-200 text-gray-600"}
                `}>
                  <span className="text-xl font-black text-orange-500">{ev.date.split(" ")[0]}</span>
                  <span className="text-xs uppercase font-bold">{ev.date.split(" ")[1]}</span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-green-500 uppercase tracking-widest bg-green-500/10 px-2 py-0.5 rounded-full">
                      {ev.sport}
                    </span>
                  </div>
                  <h3 className={`text-lg font-black mb-1 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                    {ev.event}
                  </h3>
                  <div className={`flex flex-wrap items-center gap-4 text-sm font-medium ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-orange-500" /> {ev.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-green-500" /> {ev.location}
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleFavorite(ev.id)}
                    className={`p-3 rounded-full transition-colors border
                      ${ev.isFav 
                        ? "bg-red-50 border-red-200 text-red-500 dark:bg-red-900/20 dark:border-red-800/50" 
                        : (theme === "dark" ? "bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600" : "bg-gray-100 border-gray-200 text-gray-500 hover:bg-gray-200")}
                    `}
                  >
                    <Heart className={`w-6 h-6 ${ev.isFav ? "fill-current" : ""}`} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
          {filteredEvents.length === 0 && (
            <div className="text-center py-12 text-gray-500 font-bold">
              Aucun événement trouvé.
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
