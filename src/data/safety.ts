export type SafetyCategory = "hospital" | "clinic" | "pharmacy" | "fire" | "police" | "emergency";

export interface SafetyPlace {
  id: string;
  name: string;
  category: SafetyCategory;
  categoryLabel: string;
  city: "Dakar" | "Diamniadio" | "Pikine" | "Saly";
  zone: string;
  coords: [number, number];
  phone: string;
  hours: string;
  description: string;
}

export function isHealthCategory(cat: SafetyCategory): boolean {
  return ["hospital", "clinic", "pharmacy"].includes(cat);
}

export const safetyPlaces: SafetyPlace[] = [
  // ── Hôpitaux ────────────────────────────────────────────────────────────────
  {
    id: "hopital-principal-dakar",
    name: "Hôpital Principal de Dakar",
    category: "hospital",
    categoryLabel: "Hôpital de référence",

    city: "Dakar",
    zone: "Plateau, Dakar",
    coords: [14.6845, -17.4401],
    phone: "+221 33 839 50 00",
    hours: "24h/24 — 7j/7",
    description: "Principal hôpital militaire et civil de référence au Sénégal. Urgences et réanimation disponibles 24h/24.",
  },
  {
    id: "chnu-fann",
    name: "CHNU de Fann",
    category: "hospital",
    categoryLabel: "Hôpital universitaire",

    city: "Dakar",
    zone: "Fann, Dakar",
    coords: [14.6938, -17.4630],
    phone: "+221 33 869 18 18",
    hours: "24h/24 — 7j/7",
    description: "Centre Hospitalier National Universitaire. Neurologie, maladies infectieuses, psychiatrie, urgences.",
  },
  {
    id: "hopital-le-dantec",
    name: "Hôpital Aristide Le Dantec",
    category: "hospital",
    categoryLabel: "Hôpital",

    city: "Dakar",
    zone: "Corniche Ouest, Dakar",
    coords: [14.6797, -17.4489],
    phone: "+221 33 821 25 00",
    hours: "24h/24 — 7j/7",
    description: "Hôpital général de Dakar. Cardiologie, oncologie, chirurgie, urgences.",
  },
  {
    id: "hopital-idrissa-pouye",
    name: "Hôpital Idrissa Pouye",
    category: "hospital",
    categoryLabel: "Hôpital",

    city: "Dakar",
    zone: "Grand Yoff, Dakar",
    coords: [14.7226, -17.4673],
    phone: "+221 33 869 66 00",
    hours: "24h/24 — 7j/7",
    description: "Ancien CTO. Orthopédie, traumatologie, urgences médicales. Médecin sportif disponible.",
  },
  {
    id: "hopital-roi-baudouin",
    name: "Hôpital Roi Baudouin",
    category: "hospital",
    categoryLabel: "Hôpital",

    city: "Pikine",
    zone: "Guédiawaye",
    coords: [14.7339, -17.3983],
    phone: "+221 33 855 10 00",
    hours: "24h/24 — 7j/7",
    description: "Hôpital de référence pour Pikine et Guédiawaye. Maternité, pédiatrie, urgences.",
  },
  {
    id: "hopital-diamniadio",
    name: "Hôpital Régional de Diamniadio",
    category: "hospital",
    categoryLabel: "Hôpital JOJ",

    city: "Diamniadio",
    zone: "Diamniadio, Ville Nouvelle",
    coords: [14.7280, -17.1840],
    phone: "+221 33 834 00 00",
    hours: "24h/24 — 7j/7",
    description: "Hôpital moderne de Diamniadio. Médecin sportif JOJ sur place. Proche du stade Abdoulaye Wade.",
  },
  // ── Cliniques ───────────────────────────────────────────────────────────────
  {
    id: "clinique-pasteur",
    name: "Clinique Pasteur",
    category: "clinic",
    categoryLabel: "Clinique privée",

    city: "Dakar",
    zone: "Plateau, Dakar",
    coords: [14.6825, -17.4435],
    phone: "+221 33 889 17 17",
    hours: "Lun–Sam 8h–20h · Urgences 24h/24",
    description: "Clinique privée haut de gamme. Scanner, IRM, consultations spécialisées.",
  },
  {
    id: "clinique-saly",
    name: "Clinique de Saly",
    category: "clinic",
    categoryLabel: "Clinique",

    city: "Saly",
    zone: "Saly Portudal",
    coords: [14.4612, -17.0192],
    phone: "+221 33 957 10 00",
    hours: "Lun–Dim 8h–22h · Urgences disponibles",
    description: "Clinique de la zone touristique de Saly. Médecine générale et urgences légères.",
  },
  // ── Pharmacies ──────────────────────────────────────────────────────────────
  {
    id: "pharmacie-guigon",
    name: "Pharmacie Guigon",
    category: "pharmacy",
    categoryLabel: "Pharmacie 24h/7j",

    city: "Dakar",
    zone: "Plateau, Dakar",
    coords: [14.6800, -17.4392],
    phone: "+221 33 821 12 97",
    hours: "24h/24 — 7j/7",
    description: "Pharmacie de garde permanente. Médicaments sur et sans ordonnance.",
  },
  {
    id: "pharmacie-almadies",
    name: "Pharmacie des Almadies",
    category: "pharmacy",
    categoryLabel: "Pharmacie",

    city: "Dakar",
    zone: "Almadies, Dakar",
    coords: [14.7415, -17.5065],
    phone: "+221 33 820 78 00",
    hours: "Lun–Sam 8h30–22h · Dim 9h–20h",
    description: "Pharmacie proche des hôtels des Almadies et Ngor.",
  },
  {
    id: "pharmacie-diamniadio",
    name: "Pharmacie de Diamniadio",
    category: "pharmacy",
    categoryLabel: "Pharmacie 24h/7j",

    city: "Diamniadio",
    zone: "Diamniadio, Ville Nouvelle",
    coords: [14.7275, -17.1835],
    phone: "+221 33 834 11 11",
    hours: "24h/24 — 7j/7 (pendant les JOJ)",
    description: "Pharmacie de garde pour les athlètes et visiteurs JOJ 2026.",
  },
  {
    id: "pharmacie-saly",
    name: "Pharmacie de Saly",
    category: "pharmacy",
    categoryLabel: "Pharmacie",

    city: "Saly",
    zone: "Saly Portudal",
    coords: [14.4605, -17.0185],
    phone: "+221 33 957 20 00",
    hours: "Lun–Dim 8h–21h",
    description: "Pharmacie principale de la zone touristique de Saly.",
  },
  // ── Sapeurs-Pompiers ────────────────────────────────────────────────────────
  {
    id: "pompiers-plateau",
    name: "Caserne BNSP — Plateau",
    category: "fire",
    categoryLabel: "Sapeurs-Pompiers",

    city: "Dakar",
    zone: "Plateau, Dakar",
    coords: [14.6823, -17.4382],
    phone: "18",
    hours: "24h/24 — 7j/7",
    description: "Brigade Nationale des Sapeurs-Pompiers — caserne centrale de Dakar. Urgence : 18.",
  },
  {
    id: "pompiers-liberte",
    name: "Caserne BNSP — Liberté",
    category: "fire",
    categoryLabel: "Sapeurs-Pompiers",

    city: "Dakar",
    zone: "Liberté VI, Dakar",
    coords: [14.7252, -17.4578],
    phone: "18",
    hours: "24h/24 — 7j/7",
    description: "Caserne couvrant le nord de Dakar (Liberté, Grand Yoff). Urgence : 18.",
  },
  {
    id: "pompiers-diamniadio",
    name: "Caserne BNSP — Diamniadio",
    category: "fire",
    categoryLabel: "Sapeurs-Pompiers JOJ",

    city: "Diamniadio",
    zone: "Diamniadio, Ville Nouvelle",
    coords: [14.7295, -17.1805],
    phone: "18",
    hours: "24h/24 — 7j/7",
    description: "Caserne déployée pour la sécurité JOJ 2026 à Diamniadio. Urgence : 18.",
  },
  // ── Police ──────────────────────────────────────────────────────────────────
  {
    id: "police-plateau",
    name: "Commissariat Central — Plateau",
    category: "police",
    categoryLabel: "Police Nationale",

    city: "Dakar",
    zone: "Plateau, Dakar",
    coords: [14.6840, -17.4365],
    phone: "17",
    hours: "24h/24 — 7j/7",
    description: "Direction de la Sécurité Publique. Urgence police : 17.",
  },
  {
    id: "police-almadies",
    name: "Commissariat des Almadies",
    category: "police",
    categoryLabel: "Police Nationale",

    city: "Dakar",
    zone: "Almadies, Dakar",
    coords: [14.7425, -17.5065],
    phone: "17",
    hours: "24h/24 — 7j/7",
    description: "Commissariat couvrant les Almadies, Ngor et la côte ouest. Urgence : 17.",
  },
  {
    id: "police-diamniadio",
    name: "Commissariat JOJ — Diamniadio",
    category: "police",
    categoryLabel: "Police Nationale JOJ",

    city: "Diamniadio",
    zone: "Diamniadio, Ville Nouvelle",
    coords: [14.7290, -17.1820],
    phone: "17",
    hours: "24h/24 — 7j/7",
    description: "Commissariat dédié à la sécurité des JOJ 2026. Policiers multilingues disponibles.",
  },
  {
    id: "police-pikine",
    name: "Commissariat de Pikine",
    category: "police",
    categoryLabel: "Police Nationale",

    city: "Pikine",
    zone: "Pikine, Grand Dakar",
    coords: [14.7482, -17.3908],
    phone: "17",
    hours: "24h/24 — 7j/7",
    description: "Commissariat principal de Pikine. Urgence : 17.",
  },
  // ── Urgences / SAMU ─────────────────────────────────────────────────────────
  {
    id: "samu-dakar",
    name: "SAMU National — Dakar",
    category: "emergency",
    categoryLabel: "SAMU / Urgences médicales",

    city: "Dakar",
    zone: "Hôpital Principal, Plateau",
    coords: [14.6850, -17.4398],
    phone: "15",
    hours: "24h/24 — 7j/7",
    description: "Service d'Aide Médicale Urgente. Ambulances médicalisées. Urgence : 15.",
  },
  {
    id: "samu-diamniadio",
    name: "Poste Médical JOJ — Diamniadio",
    category: "emergency",
    categoryLabel: "Poste médical JOJ",

    city: "Diamniadio",
    zone: "Village Olympique, Diamniadio",
    coords: [14.7265, -17.1850],
    phone: "15",
    hours: "24h/24 — 7j/7 (pendant les JOJ)",
    description: "Poste médical officiel JOJ 2026. Médecins, infirmiers et ambulances sur place.",
  },
];
