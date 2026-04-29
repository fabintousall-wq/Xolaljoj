import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useAppContext } from "../context/AppContext";
import { useNavigate, useSearchParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Navigation2, X, MapPin, ExternalLink, Calendar, Plus, Flame, Shield, Siren, Pill, Utensils, Waves, Trophy, Building2, Clock, Star, Phone, Award, Users } from "lucide-react";
import { stadiums, type Stadium } from "../../data/stadiums";
import { getSportIcon } from "../utils/sportIcons";
import { accommodations, type Accommodation } from "../../data/accommodations";
import { restaurants, type Restaurant } from "../../data/restaurants";
import { beaches, type Beach } from "../../data/beaches";
import { safetyPlaces, isHealthCategory, type SafetyPlace } from "../../data/safety";

// ─── Leaflet icon fix ───────────────────────────────────────────────────────
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// ─── Custom icons ───────────────────────────────────────────────────────────
const makePin = (svgPath: string, bg: string) =>
  L.divIcon({
    className: "",
    html: `<div style="background:${bg};width:38px;height:38px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 4px 12px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;cursor:pointer;">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" style="transform:rotate(45deg);flex-shrink:0">${svgPath}</svg>
    </div>`,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
  });

// SVG path data (Lucide icons)
const SVG_TROPHY    = `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>`;
const SVG_HOME      = `<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`;
const SVG_UTENSILS  = `<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3v7"/>`;
const SVG_WAVES     = `<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>`;
const SVG_PLUS      = `<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`;
const SVG_PILL      = `<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>`;
const SVG_FLAME     = `<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/>`;
const SVG_SHIELD    = `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`;
const SVG_SIREN     = `<path d="M7 18H17"/><path d="M12 2v1"/><path d="m4.22 10.22 .77.77"/><path d="M3 18h1"/><path d="m19.78 10.22-.77.77"/><path d="M21 18h-1"/><path d="M12 7a5 5 0 0 1 5 5v1H7v-1a5 5 0 0 1 5-5Z"/><path d="M12 3a1 1 0 0 1 1 1v1h-2V4a1 1 0 0 1 1-1Z"/>`;

const stadiumIcon    = makePin(SVG_TROPHY,   "#E07B39");
const accomIcon      = makePin(SVG_HOME,     "#22c55e");
const restaurantIcon = makePin(SVG_UTENSILS, "#8b5cf6");
const beachIcon      = makePin(SVG_WAVES,    "#0ea5e9");
const healthIcon     = makePin(SVG_PLUS,     "#ef4444");
const pharmacyIcon   = makePin(SVG_PILL,     "#059669");
const fireIcon       = makePin(SVG_FLAME,    "#dc2626");
const policeIcon     = makePin(SVG_SHIELD,   "#1e3a8a");

// ─── Map helpers ────────────────────────────────────────────────────────────
type CenterZoom = { center: [number, number]; zoom: number };

const MapController = ({ cz }: { cz: CenterZoom }) => {
  const map = useMap();
  useEffect(() => { map.setView(cz.center, cz.zoom, { animate: true }); }, [cz]);
  return null;
};

const MapHighlighter = ({ coords }: { coords: [number, number] | null }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView(coords, 15, { animate: true });
  }, [coords]);
  return null;
};

// ─── Types ───────────────────────────────────────────────────────────────────
type PanelItem =
  | { kind: "stadium";    data: Stadium }
  | { kind: "accom";      data: Accommodation }
  | { kind: "restaurant"; data: Restaurant }
  | { kind: "beach";      data: Beach }
  | { kind: "safety";     data: SafetyPlace };

// ─── Main component ──────────────────────────────────────────────────────────
export const MapView = () => {
  const { theme } = useAppContext();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get("highlight");

  const [cz, setCz] = useState<CenterZoom>({ center: [14.7, -17.3], zoom: 11 });
  const [activeCity, setActiveCity] = useState<"all" | "Dakar" | "Diamniadio" | "Saly">("all");
  const [showStadiums, setShowStadiums]       = useState(true);
  const [showAccoms, setShowAccoms]           = useState(true);
  const [showRestaurants, setShowRestaurants] = useState(true);
  const [showBeaches, setShowBeaches]         = useState(true);
  const [showHealth, setShowHealth]           = useState(true);
  const [showSecurity, setShowSecurity]       = useState(true);
  const [panel, setPanel]                 = useState<PanelItem | null>(null);
  const [imgErrors, setImgErrors]         = useState<Record<string, boolean>>({});

  // Highlight from URL param
  const highlightCoords = (() => {
    if (!highlightId) return null;
    const a = accommodations.find(a => a.id === highlightId);
    if (a) return a.coords;
    const s = stadiums.find(s => s.id === highlightId);
    if (s) return s.coords;
    const r = restaurants.find(r => r.id === highlightId);
    if (r) return r.coords;
    const b = beaches.find(b => b.id === highlightId);
    return b ? b.coords : null;
  })();

  useEffect(() => {
    if (!highlightId) return;
    const a = accommodations.find(a => a.id === highlightId);
    if (a) { setPanel({ kind: "accom", data: a }); return; }
    const s = stadiums.find(s => s.id === highlightId);
    if (s) { setPanel({ kind: "stadium", data: s }); return; }
    const r = restaurants.find(r => r.id === highlightId);
    if (r) { setPanel({ kind: "restaurant", data: r }); return; }
    const b = beaches.find(b => b.id === highlightId);
    if (b) setPanel({ kind: "beach", data: b });
  }, [highlightId]);

  const handleCity = (city: typeof activeCity) => {
    setActiveCity(city);
    const map: Record<typeof activeCity, CenterZoom> = {
      all:       { center: [14.65, -17.25], zoom: 10 },
      Dakar:     { center: [14.692, -17.446], zoom: 13 },
      Diamniadio:{ center: [14.75, -17.195], zoom: 13 },
      Saly:      { center: [14.445, -17.02], zoom: 13 },
    };
    setCz(map[city]);
  };

  const visibleStadiums = showStadiums
    ? (activeCity === "all" ? stadiums : stadiums.filter(s => s.city === activeCity || (activeCity === "Diamniadio" && s.city === "Pikine")))
    : [];

  const visibleAccoms = showAccoms
    ? (activeCity === "all" ? accommodations : accommodations.filter(a => a.city === activeCity))
    : [];

  const visibleRestaurants = showRestaurants
    ? (activeCity === "all" ? restaurants : restaurants.filter(r => r.city === activeCity))
    : [];

  const visibleBeaches = showBeaches
    ? (activeCity === "all"
        ? beaches
        : beaches.filter(b => b.city === activeCity || ((activeCity === "Dakar" || activeCity === "Saly") && b.city === "Entre Dakar et Saly")))
    : [];

  const healthPlaces   = safetyPlaces.filter(p => isHealthCategory(p.category));
  const securityPlaces = safetyPlaces.filter(p => !isHealthCategory(p.category));

  const visibleHealth = showHealth
    ? (activeCity === "all" ? healthPlaces : healthPlaces.filter(p => p.city === activeCity))
    : [];

  const visibleSecurity = showSecurity
    ? (activeCity === "all" ? securityPlaces : securityPlaces.filter(p => p.city === activeCity))
    : [];

  const fallback = (id: string) => setImgErrors(p => ({ ...p, [id]: true }));

  const dark = theme === "dark";

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-70px)]">
      {/* Header */}
      <div className={`p-4 border-b z-10 shadow-sm ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
        <h1 className={`text-2xl font-black uppercase tracking-tight mb-3 ${dark ? "text-white" : "text-gray-900"}`}>
          Carte Interactive
        </h1>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {(["all", "Dakar", "Diamniadio", "Saly"] as const).map(city => (
            <button key={city} onClick={() => handleCity(city)}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-bold text-sm transition-all ${
                activeCity === city
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                  : dark ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}>
              {city === "all" ? "Vue d'ensemble" : city}
            </button>
          ))}
          <button onClick={() => handleCity("Dakar")}
            className="px-4 py-2 rounded-full bg-green-500 text-white font-bold text-sm flex items-center gap-2 shadow-md shadow-green-500/30 ml-auto">
            <Navigation2 className="w-4 h-4" /> Ma Position
          </button>
        </div>
      </div>

      {/* Map + Panel */}
      <div className="flex-1 relative z-0 overflow-hidden">
        <MapContainer center={cz.center} zoom={cz.zoom} className="w-full h-full" zoomControl={false}>
          <MapController cz={cz} />
          <MapHighlighter coords={highlightCoords} />
          <TileLayer
            url={dark
              ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"}
            attribution='&copy; OpenStreetMap contributors &copy; CARTO'
          />

          {/* Stadium markers */}
          {visibleStadiums.map(s => (
            <Marker key={s.id} position={s.coords} icon={stadiumIcon}
              eventHandlers={{ click: () => setPanel({ kind: "stadium", data: s }) }} />
          ))}

          {/* Accommodation markers */}
          {visibleAccoms.map(a => (
            <Marker key={a.id} position={a.coords} icon={accomIcon}
              eventHandlers={{ click: () => setPanel({ kind: "accom", data: a }) }} />
          ))}

          {/* Restaurant markers */}
          {visibleRestaurants.map(r => (
            <Marker key={r.id} position={r.coords} icon={restaurantIcon}
              eventHandlers={{ click: () => setPanel({ kind: "restaurant", data: r }) }} />
          ))}

          {/* Beach markers */}
          {visibleBeaches.map(b => (
            <Marker key={b.id} position={b.coords} icon={beachIcon}
              eventHandlers={{ click: () => setPanel({ kind: "beach", data: b }) }} />
          ))}

          {/* Health markers */}
          {visibleHealth.map(p => (
            <Marker key={p.id} position={p.coords}
              icon={p.category === "pharmacy" ? pharmacyIcon : healthIcon}
              eventHandlers={{ click: () => setPanel({ kind: "safety", data: p }) }} />
          ))}

          {/* Security markers */}
          {visibleSecurity.map(p => (
            <Marker key={p.id} position={p.coords}
              icon={p.category === "fire" ? fireIcon : policeIcon}
              eventHandlers={{ click: () => setPanel({ kind: "safety", data: p }) }} />
          ))}
        </MapContainer>

        {/* Legend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className={`absolute bottom-4 left-4 right-4 mx-auto max-w-lg px-4 py-2.5 rounded-2xl shadow-2xl backdrop-blur-md flex gap-3 overflow-x-auto scrollbar-hide z-[1000] ${
            dark ? "bg-gray-900/90 border border-gray-800 text-white" : "bg-white/90 border border-gray-200 text-gray-900"
          }`}>
          {([
            { key: "stadiums",    label: "Stades",      color: "#E07B39", checked: showStadiums,    set: setShowStadiums },
            { key: "accoms",      label: "Logements",   color: "#22c55e", checked: showAccoms,      set: setShowAccoms },
            { key: "restaurants", label: "Restos",      color: "#8b5cf6", checked: showRestaurants, set: setShowRestaurants },
            { key: "beaches",     label: "Plages",      color: "#0ea5e9", checked: showBeaches,     set: setShowBeaches },
            { key: "health",      label: "Santé",       color: "#ef4444", checked: showHealth,      set: setShowHealth },
            { key: "security",    label: "Sécurité",    color: "#1e3a8a", checked: showSecurity,    set: setShowSecurity },
          ] as const).map(item => (
            <label key={item.key} className="flex items-center gap-1.5 text-xs font-bold cursor-pointer select-none whitespace-nowrap">
              <input type="checkbox" checked={item.checked} onChange={e => item.set(e.target.checked)}
                className="w-3 h-3" style={{ accentColor: item.color }} />
              <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ background: item.color }} />
              {item.label}
            </label>
          ))}
        </motion.div>

        {/* Side panel */}
        <AnimatePresence>
          {panel && (
            <motion.div
              initial={{ x: 320 }} animate={{ x: 0 }} exit={{ x: 320 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className={`absolute top-0 right-0 h-full w-[300px] z-[1001] flex flex-col shadow-2xl overflow-y-auto
                ${dark ? "bg-gray-900 border-l border-gray-800" : "bg-white border-l border-gray-200"}`}
            >
              {panel.kind === "stadium" ? (
                <StadiumPanel stadium={panel.data} dark={dark}
                  imgError={!!imgErrors[panel.data.id]} onImgError={() => fallback(panel.data.id)}
                  onClose={() => setPanel(null)} onSchedule={() => navigate("/schedule")} />
              ) : panel.kind === "accom" ? (
                <AccomPanel accom={panel.data} dark={dark}
                  imgError={!!imgErrors[panel.data.id]} onImgError={() => fallback(panel.data.id)}
                  onClose={() => setPanel(null)} />
              ) : panel.kind === "restaurant" ? (
                <RestaurantPanel restaurant={panel.data} dark={dark}
                  imgError={!!imgErrors[panel.data.id]} onImgError={() => fallback(panel.data.id)}
                  onClose={() => setPanel(null)} />
              ) : panel.kind === "beach" ? (
                <BeachPanel beach={panel.data} dark={dark}
                  imgError={!!imgErrors[panel.data.id]} onImgError={() => fallback(panel.data.id)}
                  onClose={() => setPanel(null)} />
              ) : (
                <SafetyPanel place={panel.data} dark={dark} onClose={() => setPanel(null)} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .leaflet-container { font-family: inherit; }
        .leaflet-popup-content-wrapper {
          background-color: ${dark ? "#1f2937" : "#ffffff"} !important;
          color: ${dark ? "#ffffff" : "#111827"} !important;
          border-radius: 16px !important;
        }
      `}</style>
    </div>
  );
};

// ─── Stadium side panel ───────────────────────────────────────────────────────
function StadiumPanel({ stadium, dark, imgError, onImgError, onClose, onSchedule }: {
  stadium: typeof stadiums[0]; dark: boolean;
  imgError: boolean; onImgError: () => void;
  onClose: () => void; onSchedule: () => void;
}) {
  return (
    <>
      <div className="relative">
        {imgError ? (
          <div className={`w-full h-36 flex items-center justify-center ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
            <Trophy className="w-12 h-12 text-gray-400" />
          </div>
        ) : (
          <img src={stadium.image} alt={stadium.name} onError={onImgError}
            className="w-full h-36 object-cover" />
        )}
        <button onClick={onClose}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors">
          <X className="w-4 h-4" />
        </button>
        <span className="absolute bottom-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          Site JOJ 2026
        </span>
      </div>
      <div className="p-4 flex-1">
        <h2 className={`text-lg font-black mb-1 ${dark ? "text-white" : "text-gray-900"}`}>{stadium.name}</h2>
        <div className="flex items-center gap-1 mb-3">
          <MapPin className="w-3 h-3 text-orange-500" />
          <span className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>{stadium.city}</span>
        </div>
        <div className="mb-3">
          <p className={`text-xs font-bold uppercase tracking-wide mb-2 ${dark ? "text-gray-500" : "text-gray-400"}`}>Sports</p>
          <div className="flex flex-wrap gap-2">
            {stadium.sports.map((s, i) => {
              const Icon = getSportIcon(s);
              return (
                <span key={i} className={`text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1 ${dark ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-700"}`}>
                  <Icon className="w-3 h-3 shrink-0" /> {s}
                </span>
              );
            })}
          </div>
        </div>
        <p className={`text-sm mb-4 flex items-center gap-1.5 ${dark ? "text-gray-400" : "text-gray-600"}`}>
          <Users className="w-3.5 h-3.5" /> Capacité : <strong>{stadium.capacity.toLocaleString()}</strong>
        </p>
        <div className="flex flex-col gap-2">
          <a href={`https://maps.google.com/?q=${stadium.coords[0]},${stadium.coords[1]}`}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-sm bg-orange-500 text-white hover:bg-orange-600 transition-colors">
            <ExternalLink className="w-4 h-4" /> Itinéraire
          </a>
          <button onClick={onSchedule}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-sm border transition-colors ${
              dark ? "border-gray-700 text-gray-300 hover:bg-gray-800" : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}>
            <Calendar className="w-4 h-4" /> Voir les événements
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Accommodation side panel ─────────────────────────────────────────────────
function AccomPanel({ accom, dark, imgError, onImgError, onClose }: {
  accom: Accommodation; dark: boolean;
  imgError: boolean; onImgError: () => void;
  onClose: () => void;
}) {
  const km = accom.distanceKm ?? 0;
  const nearestName = accom.nearestStadium ?? "Stade JOJ";
  const distColor = km < 3 ? "text-green-500" : km < 10 ? "text-orange-500" : dark ? "text-gray-400" : "text-gray-500";
  const isJOJClose = km < 5;

  return (
    <>
      <div className="relative">
        {imgError ? (
          <div className={`w-full h-36 flex items-center justify-center ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
            <Building2 className="w-12 h-12 text-gray-400" />
          </div>
        ) : (
          <img src={accom.image} alt={accom.name} onError={onImgError}
            className="w-full h-36 object-cover" />
        )}
        <button onClick={onClose}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors">
          <X className="w-4 h-4" />
        </button>
        {isJOJClose && (
          <span className="absolute bottom-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <Award className="w-3 h-3" /> Proche site JOJ
          </span>
        )}
      </div>
      <div className="p-4 flex-1">
        <span className={`text-xs font-bold px-2 py-1 rounded-full mb-2 inline-block ${dark ? "bg-gray-800 text-gray-400" : "bg-gray-100 text-gray-600"}`}>
          {accom.type}
        </span>
        <h2 className={`text-lg font-black mb-1 mt-1 ${dark ? "text-white" : "text-gray-900"}`}>{accom.name}</h2>
        <div className="flex items-center gap-1 mb-1">
          <MapPin className="w-3 h-3 text-orange-500" />
          <span className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>{accom.zone}, {accom.city}</span>
        </div>
        <p className={`text-xs font-bold mb-3 flex items-center gap-1 ${distColor}`}>
          <MapPin className="w-3 h-3 shrink-0" /> {km} km du {nearestName}
        </p>
        <div className="flex flex-wrap gap-1 mb-3">
          {accom.amenities.map((a, i) => (
            <span key={i} className={`text-xs px-2 py-1 rounded-full font-medium ${dark ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"}`}>{a}</span>
          ))}
        </div>
        <p className="text-orange-500 font-black text-lg mb-4">
          {accom.price.toLocaleString()} {accom.currency}<span className={`text-sm font-normal ${dark ? "text-gray-400" : "text-gray-500"}`}>/nuit</span>
        </p>
        <a href={`https://maps.google.com/?q=${accom.coords[0]},${accom.coords[1]}`}
          target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-sm bg-green-500 text-white hover:bg-green-600 transition-colors">
          <ExternalLink className="w-4 h-4" /> Itinéraire
        </a>
      </div>
    </>
  );
}

// ─── Restaurant side panel ───────────────────────────────────────────────────
function RestaurantPanel({ restaurant: r, dark, imgError, onImgError, onClose }: {
  restaurant: Restaurant; dark: boolean;
  imgError: boolean; onImgError: () => void; onClose: () => void;
}) {
  return (
    <>
      <div className="relative">
        {imgError
          ? <div className={`w-full h-36 flex items-center justify-center ${dark ? "bg-gray-800" : "bg-gray-100"}`}><Utensils className="w-12 h-12 text-gray-400" /></div>
          : <img src={r.image} alt={r.name} onError={onImgError} className="w-full h-36 object-cover" />
        }
        <button onClick={onClose} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors">
          <X className="w-4 h-4" />
        </button>
        <span className="absolute bottom-2 left-2 text-xs font-bold px-2 py-1 rounded-full text-white" style={{ background: r.cuisineColor }}>
          {r.cuisineLabel}
        </span>
      </div>
      <div className="p-4 flex-1">
        <h2 className={`text-lg font-black mb-1 ${dark ? "text-white" : "text-gray-900"}`}>{r.name}</h2>
        <div className="flex items-center gap-1 mb-1">
          <MapPin className="w-3 h-3 text-purple-500" />
          <span className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>{r.zone}</span>
        </div>
        <p className={`text-xs mb-2 flex items-center gap-1 ${dark ? "text-gray-400" : "text-gray-500"}`}><Clock className="w-3 h-3 shrink-0" /> {r.hours}</p>
        <p className={`text-xs font-bold mb-3 flex items-center gap-1 ${dark ? "text-gray-300" : "text-gray-700"}`}>
          <Star className="w-3 h-3 shrink-0 fill-yellow-400 text-yellow-400" /> {r.rating} · {r.reviews.toLocaleString()} avis · {r.priceMin.toLocaleString()}–{r.priceMax.toLocaleString()} FCFA
        </p>
        <div className={`p-2.5 rounded-xl mb-3 ${dark ? "bg-gray-800" : "bg-purple-50"}`}>
          <p className={`text-xs font-bold mb-1 ${dark ? "text-purple-400" : "text-purple-700"}`}>À ne pas manquer</p>
          <p className={`text-xs ${dark ? "text-gray-300" : "text-gray-700"}`}>{r.mustTry}</p>
        </div>
        <a href={`https://maps.google.com/?q=${r.coords[0]},${r.coords[1]}`}
          target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-sm bg-purple-500 text-white hover:bg-purple-600 transition-colors">
          <ExternalLink className="w-4 h-4" /> Itinéraire
        </a>
      </div>
    </>
  );
}

// ─── Beach side panel ────────────────────────────────────────────────────────
function BeachPanel({ beach: b, dark, imgError, onImgError, onClose }: {
  beach: Beach; dark: boolean;
  imgError: boolean; onImgError: () => void; onClose: () => void;
}) {
  const isFree = b.access.toLowerCase().includes("gratuit");
  return (
    <>
      <div className="relative">
        {imgError
          ? <div className={`w-full h-36 flex items-center justify-center ${dark ? "bg-gray-800" : "bg-gray-100"}`}><Waves className="w-12 h-12 text-gray-400" /></div>
          : <img src={b.image} alt={b.name} onError={onImgError} className="w-full h-36 object-cover" />
        }
        <button onClick={onClose} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors">
          <X className="w-4 h-4" />
        </button>
        <span className={`absolute bottom-2 left-2 text-xs font-bold px-2 py-1 rounded-full text-white ${isFree ? "bg-green-500" : "bg-orange-500"}`}>
          {b.access}
        </span>
      </div>
      <div className="p-4 flex-1">
        <h2 className={`text-lg font-black mb-1 ${dark ? "text-white" : "text-gray-900"}`}>{b.name}</h2>
        <div className="flex items-center gap-1 mb-1">
          <MapPin className="w-3 h-3 text-sky-500" />
          <span className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>{b.zone}</span>
        </div>
        <p className={`text-xs mb-3 flex items-center gap-1 ${dark ? "text-gray-400" : "text-gray-500"}`}><MapPin className="w-3 h-3 shrink-0" /> {b.distanceFromDakar}</p>
        <p className={`text-xs mb-3 ${dark ? "text-gray-400" : "text-gray-600"}`}>{b.description}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {b.tags.map((tag, i) => (
            <span key={i} className={`text-xs px-2 py-1 rounded-full font-medium ${dark ? "bg-sky-900/50 text-sky-300" : "bg-sky-100 text-sky-700"}`}>{tag}</span>
          ))}
        </div>
        <a href={`https://maps.google.com/?q=${b.coords[0]},${b.coords[1]}`}
          target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-sm bg-sky-500 text-white hover:bg-sky-600 transition-colors">
          <ExternalLink className="w-4 h-4" /> Itinéraire
        </a>
      </div>
    </>
  );
}

// ─── Safety side panel ───────────────────────────────────────────────────────
const safetyColor: Record<string, string> = {
  hospital: "#ef4444", clinic: "#ef4444", pharmacy: "#059669",
  fire: "#dc2626", police: "#1e3a8a", emergency: "#f97316",
};

const safetyIconMap: Record<string, React.ElementType> = {
  hospital: Plus, clinic: Plus, pharmacy: Pill,
  fire: Flame, police: Shield, emergency: Siren,
};

function SafetyPanel({ place: p, dark, onClose }: {
  place: SafetyPlace; dark: boolean; onClose: () => void;
}) {
  const color = safetyColor[p.category] ?? "#6b7280";
  const isEmergency = ["fire", "police", "emergency"].includes(p.category);
  const Icon = safetyIconMap[p.category] ?? Plus;
  return (
    <>
      <div className="relative h-28 flex items-center justify-center" style={{ background: color }}>
        <Icon className="w-14 h-14 text-white opacity-90" />
        <button onClick={onClose} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors">
          <X className="w-4 h-4" />
        </button>
        <span className="absolute bottom-2 left-2 text-xs font-bold px-2 py-1 rounded-full bg-white/20 text-white">
          {p.categoryLabel}
        </span>
      </div>
      <div className="p-4 flex-1">
        <h2 className={`text-lg font-black mb-1 ${dark ? "text-white" : "text-gray-900"}`}>{p.name}</h2>
        <div className="flex items-center gap-1 mb-3">
          <MapPin className="w-3 h-3 text-gray-400" />
          <span className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>{p.zone}</span>
        </div>
        {isEmergency && (
          <a href={`tel:${p.phone}`}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl font-black text-xl mb-3 text-white transition-opacity hover:opacity-90"
            style={{ background: color }}>
            <Phone className="w-5 h-5" /> {p.phone}
          </a>
        )}
        {!isEmergency && (
          <a href={`tel:${p.phone}`}
            className={`flex items-center gap-2 text-sm font-bold mb-3 ${dark ? "text-gray-300" : "text-gray-700"}`}>
            <Phone className="w-4 h-4" /> {p.phone}
          </a>
        )}
        <p className={`text-xs mb-3 flex items-center gap-1 ${dark ? "text-gray-400" : "text-gray-500"}`}><Clock className="w-3 h-3 shrink-0" /> {p.hours}</p>
        <p className={`text-xs mb-4 ${dark ? "text-gray-400" : "text-gray-600"}`}>{p.description}</p>
        <a href={`https://maps.google.com/?q=${p.coords[0]},${p.coords[1]}`}
          target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-sm text-white transition-opacity hover:opacity-90"
          style={{ background: color }}>
          <ExternalLink className="w-4 h-4" /> Itinéraire
        </a>
      </div>
    </>
  );
}
