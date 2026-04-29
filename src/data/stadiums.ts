export interface Stadium {
  id: string;
  name: string;
  city: string;
  zone: string;
  coords: [number, number];
  capacity: number;
  sports: string[];
  type: "outdoor" | "indoor" | "aquatic";
  image: string;
  imageCredit?: string;
  description: string;
  features: string[];
  events?: string[];
  isMainVenue?: boolean;
}

export const stadiums: Stadium[] = [
  {
    id: "stade-abdoulaye-wade",
    name: "Stade Abdoulaye Wade",
    city: "Diamniadio",
    zone: "Diamniadio, Ville Nouvelle",
    coords: [14.718, -17.175],
    capacity: 50000,
    sports: ["Cérémonie d'ouverture", "Cérémonie de clôture", "Athlétisme", "Football"],
    type: "outdoor",
    image: "https://upload.wikimedia.org/wikipedia/fr/2/2f/Stade-Senegal-Me-Abdoulaye-Wade-768x475.jpg",
    description: "Le plus grand stade du Sénégal et site principal des JOJ 2026. Inauguré en 2022, il accueille la cérémonie d'ouverture et les finales d'athlétisme.",
    features: ["Pelouse naturelle hybride", "Loges VIP 2 000 places", "Écrans géants 4K", "Éclairage LED broadcast", "Parking 5 000 véhicules"],
    events: ["31 Oct — Cérémonie d'ouverture", "13 Nov — Cérémonie de clôture", "Finales Athlétisme"],
    isMainVenue: true,
  },
  {
    id: "dakar-arena",
    name: "Dakar Arena",
    city: "Diamniadio",
    zone: "Diamniadio, près du stade A. Wade",
    coords: [14.7272, -17.1819],
    capacity: 15000,
    sports: ["Basketball 3x3", "Basketball 5v5", "Volleyball", "Boxe", "Taekwondo", "Judo"],
    type: "indoor",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Dakar_Arena%2C_Senegal.jpg",
    description: "La plus grande salle couverte d'Afrique de l'Ouest. Climatisée, elle accueille tous les sports indoor des JOJ.",
    features: ["Climatisation centrale", "Parquet NBA-standard", "Parking 3 000 véhicules", "Food court 8 restaurants", "Écrans 360°"],
    events: ["Basketball 3x3 — toutes phases", "Volleyball — demi-finales & finales", "Boxe — toutes catégories"],
  },
  {
    id: "stade-iba-mar-diop",
    name: "Stade Iba Mar Diop",
    city: "Dakar",
    zone: "Médina, Dakar",
    coords: [14.6937, -17.4441],
    capacity: 10000,
    sports: ["Athlétisme", "Football", "Rugby à 7"],
    type: "outdoor",
    image: "https://images.unsplash.com/flagged/photo-1575297809405-afbed70afb03?w=640&q=80",
    description: "Stade historique de Dakar entièrement rénové pour les JOJ 2026. Piste d'athlétisme synthétique homologuée World Athletics.",
    features: ["Piste synthétique Mondo", "Tribune rénovée", "Éclairage broadcast", "Accès métro BRT"],
    events: ["Athlétisme — phases de qualification", "Football — tour préliminaire"],
  },
  {
    id: "stade-alassane-djigo",
    name: "Stade Alassane Djigo",
    city: "Pikine",
    zone: "Pikine, Grand Dakar",
    coords: [14.7484, -17.3927],
    capacity: 15000,
    sports: ["Football", "Handball"],
    type: "outdoor",
    image: "https://images.unsplash.com/photo-1686947079063-f1e7a7dfc6a9?w=640&q=80",
    description: "Stade de Pikine rénové avec pelouse hybride et éclairage LED haute définition pour les retransmissions TV.",
    features: ["Pelouse hybride", "Éclairage LED 2 500 lux", "Tribune 15 000 places", "Vestiaires UEFA-standard"],
    events: ["Football — phases de groupes et quarts", "Handball — phases de qualification"],
  },
  {
    id: "piscine-olympique-dakar",
    name: "Piscine Olympique de Dakar",
    city: "Dakar",
    zone: "Dakar",
    coords: [14.7, -17.46],
    capacity: 3000,
    sports: ["Natation", "Plongeon", "Water-polo", "Nage synchronisée"],
    type: "aquatic",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Piscine_Olympique_Nationale_01.jpg",
    description: "Piscine 50m homologuée FINA, rénovée en 2025. Système de chronométrage Omega et tribunes couvertes.",
    features: ["Bassin 50m x 25m", "Chronométrage Omega", "Bassin de plongeon 5m/10m", "Tribune couverte", "Vestiaires athlètes"],
    events: ["Natation — toutes épreuves", "Plongeon — toutes épreuves", "Water-polo — toutes phases"],
  },
];

// ─── Utilities ────────────────────────────────────────────────────────────────
export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function nearestStadium(coords: [number, number]): { stadium: Stadium; km: number } {
  let best = stadiums[0];
  let bestKm = haversineKm(coords[0], coords[1], best.coords[0], best.coords[1]);
  for (const s of stadiums.slice(1)) {
    const km = haversineKm(coords[0], coords[1], s.coords[0], s.coords[1]);
    if (km < bestKm) { best = s; bestKm = km; }
  }
  return { stadium: best, km: Math.round(bestKm * 10) / 10 };
}

