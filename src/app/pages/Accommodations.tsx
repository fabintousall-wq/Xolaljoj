import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router";
import { MapPin, Star, Heart, ExternalLink, Map as MapIcon, SlidersHorizontal, Clock, Building2, Utensils, Waves, Award, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { accommodations, type AccommodationType, type AccomCity } from "../../data/accommodations";
import { restaurants, type CuisineType } from "../../data/restaurants";
import { beaches } from "../../data/beaches";

const FALLBACK = "https://placehold.co/600x400/1f2937/9ca3af?text=Photo";
const MAX_BUDGET = 190000;

type SectionTab = "logements" | "restaurants" | "plages";

export const Accommodations = () => {
  const { theme } = useAppContext();
  const navigate = useNavigate();
  const dark = theme === "dark";

  const [sectionTab, setSectionTab] = useState<SectionTab>("logements");

  // Logements filters
  const [typeFilter, setTypeFilter] = useState<AccommodationType | "all">("all");
  const [cityFilter, setCityFilter] = useState<AccomCity | "all">("all");
  const [maxBudget, setMaxBudget] = useState(MAX_BUDGET);
  const [showBudget, setShowBudget] = useState(false);

  // Restaurants filters
  const [cuisineFilter, setCuisineFilter] = useState<CuisineType | "all">("all");
  const [restoCityFilter, setRestoCityFilter] = useState<"all" | "Dakar" | "Saly" | "Diamniadio">("all");

  // Beaches filters
  const [beachCityFilter, setBeachCityFilter] = useState<"all" | "Dakar" | "Saly" | "Entre Dakar et Saly">("all");

  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const fallback = (id: string) => setImgErrors(p => ({ ...p, [id]: true }));
  const src = (id: string, url: string) => (imgErrors[id] ? FALLBACK : url);

  const filteredAccoms = useMemo(() =>
    accommodations.filter(a => {
      if (typeFilter !== "all" && a.type !== typeFilter) return false;
      if (cityFilter !== "all" && a.city !== cityFilter) return false;
      if (a.price > maxBudget) return false;
      return true;
    }), [typeFilter, cityFilter, maxBudget]);

  const filteredRestos = useMemo(() =>
    restaurants.filter(r => {
      if (cuisineFilter !== "all" && r.cuisine !== cuisineFilter) return false;
      if (restoCityFilter !== "all" && r.city !== restoCityFilter) return false;
      return true;
    }), [cuisineFilter, restoCityFilter]);

  const filteredBeaches = useMemo(() =>
    beaches.filter(b => beachCityFilter === "all" || b.city === beachCityFilter),
    [beachCityFilter]);

  const sectionTabs: { id: SectionTab; label: string; Icon: LucideIcon }[] = [
    { id: "logements",   label: "Logements",   Icon: Building2 },
    { id: "restaurants", label: "Restaurants",  Icon: Utensils },
    { id: "plages",      label: "Plages",       Icon: Waves },
  ];

  const typeTabs: { id: AccommodationType | "all"; label: string }[] = [
    { id: "all",       label: "Tout Voir" },
    { id: "hotel",     label: "Hôtels" },
    { id: "resort",    label: "Resorts" },
    { id: "villa",     label: "Villas" },
    { id: "airbnb",    label: "Airbnb" },
    { id: "studio",    label: "Studios" },
    { id: "hostel",    label: "Hostels" },
    { id: "ecolodge",  label: "Eco-lodges" },
  ];

  const cityTabs: { id: AccomCity | "all"; label: string }[] = [
    { id: "all", label: "Toutes les villes" },
    { id: "Dakar", label: "Dakar" },
    { id: "Diamniadio", label: "Diamniadio" },
    { id: "Saly", label: "Saly" },
  ];

  const cuisines = ["all", ...Array.from(new Set(restaurants.map(r => r.cuisine)))] as (CuisineType | "all")[];
  const cuisineLabel: Record<string, string> = {
    all: "Tout", senegalais: "Sénégalais", japonais: "Japonais", thai: "Thaï",
    chinois: "Chinois", "fruits-de-mer": "Mer", "fusion-asiatique": "Fusion",
    francais: "Français", international: "International", africain: "Africain",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <h1 className={`text-3xl md:text-4xl font-black uppercase tracking-tight ${dark ? "text-white" : "text-gray-900"}`}>
          Logements & Activités
        </h1>
        {sectionTab === "logements" && (
          <button onClick={() => setShowBudget(p => !p)}
            className={`p-2 rounded-xl transition-colors ${showBudget ? "bg-orange-500 text-white" : dark ? "bg-gray-800 text-gray-400" : "bg-gray-100 text-gray-600"}`}>
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Section tabs */}
      <div className={`flex gap-1 p-1 rounded-2xl mb-6 w-fit ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
        {sectionTabs.map(tab => (
          <button key={tab.id} onClick={() => setSectionTab(tab.id)}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-1.5 ${
              sectionTab === tab.id
                ? "bg-gradient-to-r from-green-500 to-orange-500 text-white shadow"
                : dark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"
            }`}>
            <tab.Icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* ── LOGEMENTS ── */}
      {sectionTab === "logements" && (
        <>
          <AnimatePresence>
            {showBudget && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className={`mb-4 p-4 rounded-2xl border ${dark ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200"}`}>
                <div className="flex justify-between mb-2">
                  <span className={`text-sm font-bold ${dark ? "text-gray-300" : "text-gray-700"}`}>Budget max / nuit</span>
                  <span className="text-sm font-black text-orange-500">{maxBudget.toLocaleString("fr-FR")} FCFA</span>
                </div>
                <input type="range" min={15000} max={MAX_BUDGET} step={5000} value={maxBudget}
                  onChange={e => setMaxBudget(Number(e.target.value))} className="w-full accent-orange-500" />
                <div className="flex justify-between text-xs mt-1">
                  <span className={dark ? "text-gray-500" : "text-gray-400"}>15 000 FCFA</span>
                  <span className="text-green-500 font-bold">{filteredAccoms.length} logement{filteredAccoms.length !== 1 ? "s" : ""} disponible{filteredAccoms.length !== 1 ? "s" : ""}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-2">
            {typeTabs.map(tab => (
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} key={tab.id}
                onClick={() => setTypeFilter(tab.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-bold text-sm transition-all shadow-sm ${
                  typeFilter === tab.id
                    ? "bg-gradient-to-r from-green-500 to-orange-500 text-white"
                    : dark ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}>{tab.label}</motion.button>
            ))}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-6">
            {cityTabs.map(tab => (
              <button key={tab.id} onClick={() => setCityFilter(tab.id)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap font-bold text-xs transition-all ${
                  cityFilter === tab.id
                    ? "bg-orange-500/20 text-orange-500 border border-orange-500"
                    : dark ? "bg-gray-800/50 text-gray-400 border border-gray-700" : "bg-gray-100 text-gray-500 border border-gray-200"
                }`}>{tab.label}</button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredAccoms.map(item => {
                const km = item.distanceKm ?? 0;
                const distColor = km < 3 ? "text-green-500" : km < 10 ? "text-orange-500" : dark ? "text-gray-400" : "text-gray-500";

                return (
                  <motion.div layout key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className={`rounded-3xl overflow-hidden shadow-lg border flex flex-col group cursor-pointer ${dark ? "bg-gray-800 border-gray-700 hover:border-gray-600" : "bg-white border-gray-100 hover:shadow-xl"}`}>
                    <div className="relative h-48 overflow-hidden">
                      <img src={src(item.id, item.image)} alt={item.name} onError={() => fallback(item.id)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      {item.jojPromo && (
                        <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow flex items-center gap-1">
                          <Award className="w-3 h-3" /> {km} km — site JOJ
                        </span>
                      )}
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-orange-500 transition-colors">
                        <Heart className="w-4 h-4" />
                      </motion.button>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="bg-orange-500 text-xs font-bold px-2 py-1 rounded-md mb-1 inline-block">{item.typeLabel}</span>
                        <h3 className="text-xl font-black drop-shadow-md">{item.name}</h3>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                            <MapPin className="w-3.5 h-3.5 text-orange-500" /> {item.zone}, {item.city}
                          </div>
                          {item.nearestStadium && (
                            <p className={`text-xs font-bold mt-0.5 flex items-center gap-1 ${distColor}`}>
                              <MapPin className="w-3 h-3 shrink-0" /> {km} km du {item.nearestStadium}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded-md text-xs font-bold shrink-0">
                          <Star className="w-3 h-3 fill-current" /> {item.rating} ({item.reviews})
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {item.amenities.map((a, i) => (
                          <span key={i} className={`text-xs px-2 py-1 rounded-md font-medium ${dark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"}`}>{a}</span>
                        ))}
                      </div>
                      <div className="mt-auto pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center gap-2">
                        <div className={`font-black text-lg ${dark ? "text-white" : "text-gray-900"}`}>
                          {item.price.toLocaleString("fr-FR")} <span className="text-sm font-normal text-gray-400">FCFA/nuit</span>
                        </div>
                        <div className="flex gap-2">
                          <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                            onClick={() => navigate(`/map?highlight=${item.id}`)}
                            className={`p-2 rounded-full border ${dark ? "border-gray-700 text-gray-400 hover:border-orange-500 hover:text-orange-500" : "border-gray-300 text-gray-500 hover:border-orange-500 hover:text-orange-500"}`} title="Voir sur la carte">
                            <MapIcon className="w-4 h-4" />
                          </motion.button>
                          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                            className="bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-md">
                            Réserver
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {filteredAccoms.length === 0 && (
              <div className="col-span-2 text-center py-16 flex flex-col items-center">
                <Search className="w-12 h-12 mb-3 text-gray-400" />
                <p className={`font-bold ${dark ? "text-gray-400" : "text-gray-500"}`}>Aucun logement pour ces filtres.</p>
              </div>
            )}
          </div>
        </>
      )}

      {/* ── RESTAURANTS ── */}
      {sectionTab === "restaurants" && (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-3">
            {cuisines.map(c => (
              <button key={c} onClick={() => setCuisineFilter(c)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap font-bold text-xs transition-all ${
                  cuisineFilter === c
                    ? "bg-orange-500 text-white"
                    : dark ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-white text-gray-600 border border-gray-200"
                }`}>{cuisineLabel[c] ?? c}</button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-6">
            {(["all", "Dakar", "Diamniadio", "Saly"] as const).map(c => (
              <button key={c} onClick={() => setRestoCityFilter(c)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap font-bold text-xs transition-all ${
                  restoCityFilter === c
                    ? "bg-orange-500/20 text-orange-500 border border-orange-500"
                    : dark ? "bg-gray-800/50 text-gray-400 border border-gray-700" : "bg-gray-100 text-gray-500 border border-gray-200"
                }`}>{c === "all" ? "Toutes villes" : c}</button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredRestos.map(r => (
              <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`rounded-3xl overflow-hidden border shadow-lg flex flex-col ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}>
                <div className="relative h-44 overflow-hidden">
                  <img src={src(r.id, r.image)} alt={r.name} onError={() => fallback(r.id)}
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full text-white shadow"
                    style={{ backgroundColor: r.cuisineColor }}>{r.cuisineLabel}</span>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-lg font-black drop-shadow">{r.name}</h3>
                    <p className="text-xs opacity-80">{r.zone}</p>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded-md text-xs font-bold">
                      <Star className="w-3 h-3 fill-current" /> {r.rating} ({r.reviews})
                    </div>
                    <div className="flex items-center gap-1 text-xs font-medium text-gray-400">
                      <Clock className="w-3 h-3" /> {r.hours}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {r.specialty.map((s, i) => (
                      <span key={i} className={`text-xs px-2 py-1 rounded-md font-medium ${dark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"}`}>{s}</span>
                    ))}
                  </div>
                  <div className={`text-xs font-bold px-3 py-2 rounded-xl mb-3 flex items-center gap-1.5 ${dark ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" : "bg-orange-50 text-orange-600 border border-orange-200"}`}>
                    <Star className="w-3 h-3 shrink-0" /> Must Try : {r.mustTry}
                  </div>
                  <div className="mt-auto flex justify-between items-center pt-2 border-t border-gray-100 dark:border-gray-700">
                    <span className="text-orange-500 font-black text-sm">
                      {r.priceMin.toLocaleString()} – {r.priceMax.toLocaleString()} FCFA
                    </span>
                    <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                      className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-1.5 rounded-full font-bold text-xs">
                      Réserver une table
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* ── PLAGES ── */}
      {sectionTab === "plages" && (
        <>
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-6">
            {(["all", "Dakar", "Saly", "Entre Dakar et Saly"] as const).map(c => (
              <button key={c} onClick={() => setBeachCityFilter(c)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap font-bold text-xs transition-all ${
                  beachCityFilter === c
                    ? "bg-blue-500/20 text-blue-500 border border-blue-500"
                    : dark ? "bg-gray-800/50 text-gray-400 border border-gray-700" : "bg-gray-100 text-gray-500 border border-gray-200"
                }`}>{c === "all" ? "Toutes" : c}</button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredBeaches.map(beach => (
              <motion.div key={beach.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`rounded-3xl overflow-hidden border shadow-lg flex flex-col ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}>
                <div className="relative h-44 overflow-hidden">
                  <img src={src(beach.id, beach.image)} alt={beach.name} onError={() => fallback(beach.id)}
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full ${beach.access === "Gratuit" ? "bg-green-500" : "bg-orange-500"} text-white`}>
                    {beach.access}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-lg font-black drop-shadow">{beach.name}</h3>
                    <p className="text-xs opacity-80">{beach.distanceFromDakar}</p>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className={`text-xs mb-3 ${dark ? "text-gray-400" : "text-gray-500"}`}>{beach.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {beach.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded-full font-medium bg-blue-500/15 text-blue-500 border border-blue-500/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex-1">
                      <p className={`text-xs font-bold mb-0.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>Idéal pour</p>
                      <p className={`text-xs font-medium ${dark ? "text-gray-300" : "text-gray-600"}`}>{beach.bestFor.join(" · ")}</p>
                    </div>
                    <a href={`https://maps.google.com/?q=${beach.coords[0]},${beach.coords[1]}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs font-bold text-orange-500 hover:underline">
                      <ExternalLink className="w-3 h-3" /> Voir
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
