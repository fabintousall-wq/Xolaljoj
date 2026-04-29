export interface Beach {
  id: string;
  name: string;
  city: "Dakar" | "Saly" | "Entre Dakar et Saly";
  zone: string;
  coords: [number, number];
  access: string;
  tags: string[];
  description: string;
  image: string;
  distanceFromDakar: string;
  bestFor: string[];
}

export const beaches: Beach[] = [
  {
    id: "plage-almadies",
    name: "Plage des Almadies",
    city: "Dakar",
    zone: "Almadies — Point le plus à l'ouest d'Afrique",
    coords: [14.7456, -17.5218],
    access: "Gratuit",
    tags: ["Surf", "Coucher de soleil", "Accès facile", "Restaurants"],
    description: "La plage la plus à l'ouest du continent africain. Idéale pour le surf et les couchers de soleil spectaculaires.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=640&q=80",
    distanceFromDakar: "12 km du centre",
    bestFor: ["Surf", "Coucher de soleil", "Photos"],
  },
  {
    id: "plage-ngor",
    name: "Plage de l'Île de Ngor",
    city: "Dakar",
    zone: "Ngor — Accès en pirogue 5 min",
    coords: [14.7478, -17.5198],
    access: "1 500 FCFA (pirogue)",
    tags: ["Famille", "Plongée", "Eaux calmes", "Île"],
    description: "Petite île accessible en pirogue depuis Ngor. Eaux calmes, idéales pour la famille et la plongée.",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=640&q=80",
    distanceFromDakar: "13 km + pirogue",
    bestFor: ["Famille", "Plongée", "Détente"],
  },
  {
    id: "plage-yoff",
    name: "Plage de Yoff",
    city: "Dakar",
    zone: "Yoff — Ambiance locale authentique",
    coords: [14.7604, -17.4841],
    access: "Gratuit",
    tags: ["Pêche traditionnelle", "Ambiance locale", "Surf", "Pirogues colorées"],
    description: "Grande plage de pêcheurs avec une atmosphère sénégalaise authentique. Pirogues colorées et surf.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=640&q=80",
    distanceFromDakar: "8 km du centre",
    bestFor: ["Culture locale", "Photographie", "Surf"],
  },
  {
    id: "plage-toubab-dialaw",
    name: "Plage de Toubab Dialaw",
    city: "Entre Dakar et Saly",
    zone: "Toubab Dialaw — Village artiste",
    coords: [14.5741, -17.0641],
    access: "Gratuit",
    tags: ["Art", "Village d'artistes", "Vagues spectaculaires", "Falaises"],
    description: "Village d'artistes avec des falaises spectaculaires surplombant l'Atlantique. Ambiance bohème unique.",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=640&q=80",
    distanceFromDakar: "45 km de Dakar",
    bestFor: ["Art", "Paysages", "Dépaysement"],
  },
  {
    id: "lagune-somone",
    name: "Lagune de La Somone",
    city: "Saly",
    zone: "La Somone — Réserve naturelle",
    coords: [14.4721, -16.9874],
    access: "Gratuit",
    tags: ["Dauphins", "Mangroves", "Kayak", "Oiseaux", "Nature préservée"],
    description: "Réserve naturelle protégée avec dauphins, mangroves et biodiversité exceptionnelle. Kayak et pirogues.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=640&q=80",
    distanceFromDakar: "75 km",
    bestFor: ["Nature", "Dauphins", "Kayak", "Famille"],
  },
  {
    id: "grande-plage-saly",
    name: "Grande Plage de Saly",
    city: "Saly",
    zone: "Saly Portudal — 12 km de sable",
    coords: [14.4602, -17.0178],
    access: "Gratuit",
    tags: ["Surf", "Snorkeling", "Resorts", "Sports nautiques", "Longue plage"],
    description: "12 km de plage de sable doré bordée de cocotiers et de resorts. Sports nautiques, surf, snorkeling.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=640&q=80",
    distanceFromDakar: "78 km",
    bestFor: ["Surf", "Snorkeling", "Farniente"],
  },
  {
    id: "plage-nianing",
    name: "Plage de Nianing",
    city: "Saly",
    zone: "Nianing — Plage sauvage préservée",
    coords: [14.4012, -16.945],
    access: "Gratuit",
    tags: ["Sauvage", "Calme", "Cocotiers", "Tortues marines"],
    description: "Plage sauvage et préservée au sud de Saly. Tortues marines en saison, cocotiers, cadre idyllique.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=640&q=80",
    distanceFromDakar: "90 km",
    bestFor: ["Détente", "Plage sauvage", "Observation tortues"],
  },
];
