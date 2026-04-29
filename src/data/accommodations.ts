export type AccommodationType = "hotel" | "airbnb" | "studio" | "villa" | "resort" | "hostel" | "ecolodge";
export type AccomCity = "Dakar" | "Diamniadio" | "Saly";

export interface Accommodation {
  id: string;
  name: string;
  type: AccommodationType;
  typeLabel: string;
  city: AccomCity;
  zone: string;
  coords: [number, number];
  price: number;
  currency: "FCFA";
  rating: number;
  reviews: number;
  amenities: string[];
  image: string;
  nearestStadium?: string;
  distanceKm?: number;
  jojPromo?: boolean;
}

const IMG_FALLBACK = "https://placehold.co/600x400/1f2937/9ca3af?text=Photo";

export const accommodations: Accommodation[] = [
  // ─── DAKAR — HÔTELS ───────────────────────────────────────────────────────
  {
    id: "king-fahd-palace",
    name: "King Fahd Palace Hotel",
    type: "hotel", typeLabel: "Hôtel 5 Étoiles",
    city: "Dakar", zone: "Almadies",
    coords: [14.7448, -17.5112],
    price: 150000, currency: "FCFA",
    rating: 4.9, reviews: 2341,
    amenities: ["Piscine", "Spa", "Plage privée", "Golf", "Casino", "Wifi Gratuit"],
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 6.1, jojPromo: true,
  },
  {
    id: "radisson-blu-sea-plaza",
    name: "Radisson Blu Dakar Sea Plaza",
    type: "hotel", typeLabel: "Hôtel 5 Étoiles",
    city: "Dakar", zone: "Corniche Ouest",
    coords: [14.7312, -17.4889],
    price: 125000, currency: "FCFA",
    rating: 4.8, reviews: 1205,
    amenities: ["Wifi Gratuit", "Petit-déjeuner", "Piscine", "Vue sur Mer", "Spa"],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 3.1, jojPromo: true,
  },
  {
    id: "pullman-dakar-teranga",
    name: "Pullman Dakar Teranga",
    type: "hotel", typeLabel: "Hôtel 5 Étoiles",
    city: "Dakar", zone: "Le Plateau",
    coords: [14.6757, -17.4388],
    price: 130000, currency: "FCFA",
    rating: 4.7, reviews: 1876,
    amenities: ["Piscine", "Spa", "Restaurant gastronomique", "Vue sur mer", "Bar rooftop"],
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 2.5, jojPromo: true,
  },
  {
    id: "hotel-teranga",
    name: "Hôtel Teranga",
    type: "hotel", typeLabel: "Hôtel 4 Étoiles",
    city: "Dakar", zone: "Place de l'Indépendance",
    coords: [14.6691, -17.4378],
    price: 75000, currency: "FCFA",
    rating: 4.3, reviews: 876,
    amenities: ["Wifi Gratuit", "Restaurant", "Bar", "Climatisation"],
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 4.2,
  },
  {
    id: "onomo-hotel-dakar",
    name: "Onomo Hotel Dakar",
    type: "hotel", typeLabel: "Hôtel 3 Étoiles",
    city: "Dakar", zone: "Plateau",
    coords: [14.672, -17.441],
    price: 55000, currency: "FCFA",
    rating: 4.1, reviews: 654,
    amenities: ["Wifi", "Restaurant", "Clim", "Parking", "Bar"],
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 3.8,
  },
  // ─── DAKAR — AIRBNB / VILLAS ──────────────────────────────────────────────
  {
    id: "villa-ngor",
    name: "Villa Ngor – Vue Île",
    type: "villa", typeLabel: "Airbnb Premium",
    city: "Dakar", zone: "Ngor",
    coords: [14.7478, -17.5198],
    price: 85000, currency: "FCFA",
    rating: 4.8, reviews: 412,
    amenities: ["Piscine privée", "Cuisine équipée", "Jardin", "Vue île de Ngor"],
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 6.1,
  },
  {
    id: "studio-almadies",
    name: "Studio Almadies – Promo JOJ",
    type: "studio", typeLabel: "Studio",
    city: "Dakar", zone: "Almadies",
    coords: [14.742, -17.5088],
    price: 28000, currency: "FCFA",
    rating: 4.4, reviews: 234,
    amenities: ["Wifi Rapide", "Climatisation", "Cuisine", "Parking"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 3.2, jojPromo: true,
  },
  {
    id: "appartement-mermoz",
    name: "Appartement Mermoz Dakar",
    type: "airbnb", typeLabel: "Appartement",
    city: "Dakar", zone: "Mermoz",
    coords: [14.7189, -17.4732],
    price: 35000, currency: "FCFA",
    rating: 4.5, reviews: 187,
    amenities: ["Wifi", "Clim", "2 chambres", "Cuisine"],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=640&q=80",
    nearestStadium: "Stade Iba Mar Diop", distanceKm: 4.8,
  },
  // ─── DIAMNIADIO ───────────────────────────────────────────────────────────
  {
    id: "pullman-diamniadio",
    name: "Pullman Diamniadio",
    type: "hotel", typeLabel: "Hôtel 5 Étoiles",
    city: "Diamniadio", zone: "Ville Nouvelle",
    coords: [14.7225, -17.1762],
    price: 95000, currency: "FCFA",
    rating: 4.6, reviews: 987,
    amenities: ["Navette stade", "Piscine", "Gym", "Spa", "Restaurant"],
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 0.8, jojPromo: true,
  },
  {
    id: "hotel-futur-diamniadio",
    name: "Hôtel du Futur Diamniadio",
    type: "hotel", typeLabel: "Hôtel 4 Étoiles",
    city: "Diamniadio", zone: "Centre Diamniadio",
    coords: [14.725, -17.182],
    price: 65000, currency: "FCFA",
    rating: 4.4, reviews: 189,
    amenities: ["Wifi Gratuit", "Piscine", "Navette stade", "Restaurant"],
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 1.2, jojPromo: true,
  },
  {
    id: "residence-olympique-diamniadio",
    name: "Résidence Olympique Diamniadio",
    type: "airbnb", typeLabel: "Appartement moderne",
    city: "Diamniadio", zone: "Près du stade",
    coords: [14.722, -17.178],
    price: 45000, currency: "FCFA",
    rating: 4.5, reviews: 340,
    amenities: ["Wifi Rapide", "Cuisine", "Parking", "Clim"],
    image: "https://images.unsplash.com/photo-1594873604892-b599f847e859?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 0.5, jojPromo: true,
  },
  {
    id: "auberge-joj-diamniadio",
    name: "Auberge JOJ Diamniadio",
    type: "hostel", typeLabel: "Auberge / Hostel",
    city: "Diamniadio", zone: "Centre Diamniadio",
    coords: [14.728, -17.19],
    price: 18000, currency: "FCFA",
    rating: 4.1, reviews: 94,
    amenities: ["Wifi", "Dortoir 6 places", "Casier", "Café"],
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 1.8, jojPromo: true,
  },
  // ─── SALY ─────────────────────────────────────────────────────────────────
  {
    id: "lamantin-beach-resort",
    name: "Lamantin Beach Resort & Spa",
    type: "resort", typeLabel: "Resort 5 Étoiles",
    city: "Saly", zone: "Saly Portudal",
    coords: [14.4602, -17.0178],
    price: 185000, currency: "FCFA",
    rating: 4.9, reviews: 3102,
    amenities: ["Plage privée", "Spa 5 étoiles", "Golf 18 trous", "3 piscines", "Petit-déjeuner"],
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 78,
  },
  {
    id: "saly-hotel-spa",
    name: "Saly Hôtel & Spa",
    type: "hotel", typeLabel: "Hôtel 4 Étoiles",
    city: "Saly", zone: "Saly Portudal",
    coords: [14.464, -17.022],
    price: 95000, currency: "FCFA",
    rating: 4.7, reviews: 654,
    amenities: ["Plage", "Spa", "Piscine", "Petit-déjeuner"],
    image: "https://images.unsplash.com/photo-1501117716987-c8c394bb29df?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 78,
  },
  {
    id: "les-bougainvillees",
    name: "Les Bougainvillées – Bungalows",
    type: "villa", typeLabel: "Bungalow / Villa",
    city: "Saly", zone: "Saly",
    coords: [14.463, -17.02],
    price: 55000, currency: "FCFA",
    rating: 4.5, reviews: 228,
    amenities: ["Jardin privé", "Cuisine", "Piscine commune", "Wifi"],
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 80,
  },
  {
    id: "ecolodge-saly",
    name: "Éco-Lodge Saly Nature",
    type: "ecolodge", typeLabel: "Éco-lodge",
    city: "Saly", zone: "Saly",
    coords: [14.458, -17.015],
    price: 22000, currency: "FCFA",
    rating: 4.3, reviews: 87,
    amenities: ["Nature", "Vélos inclus", "Petit-déjeuner bio", "Wifi"],
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=640&q=80",
    nearestStadium: "Stade Abdoulaye Wade", distanceKm: 82,
  },
];
