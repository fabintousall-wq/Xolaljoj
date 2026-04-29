export type CuisineType =
  | "senegalais" | "japonais" | "thai" | "chinois"
  | "fruits-de-mer" | "fusion-asiatique" | "francais" | "italien"
  | "international" | "africain";

export interface Restaurant {
  id: string;
  name: string;
  cuisine: CuisineType;
  cuisineLabel: string;
  cuisineColor: string;
  city: "Dakar" | "Saly" | "Diamniadio";
  zone: string;
  coords: [number, number];
  priceMin: number;
  priceMax: number;
  rating: number;
  reviews: number;
  hours: string;
  specialty: string[];
  image: string;
  mustTry: string;
}

export const restaurants: Restaurant[] = [
  {
    id: "chez-loutcha",
    name: "Chez Loutcha",
    cuisine: "senegalais", cuisineLabel: "Sénégalais traditionnel", cuisineColor: "#27AE60",
    city: "Dakar", zone: "Plateau, Dakar",
    coords: [14.6698, -17.4369],
    priceMin: 5000, priceMax: 15000,
    rating: 4.9, reviews: 2234,
    hours: "11h – 22h",
    specialty: ["Thiébou Dieune", "Yassa Poulet", "Mafé", "Domoda", "Caldou"],
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=640&q=80",
    mustTry: "Thiébou Dieune rouge (plat national)",
  },
  {
    id: "le-lagon-1",
    name: "Le Lagon I",
    cuisine: "fruits-de-mer", cuisineLabel: "Fruits de Mer", cuisineColor: "#2980B9",
    city: "Dakar", zone: "Corniche Ouest, Dakar",
    coords: [14.7289, -17.491],
    priceMin: 20000, priceMax: 55000,
    rating: 4.8, reviews: 1432,
    hours: "12h – 23h",
    specialty: ["Homard grillé", "Crevettes géantes", "Terrasse face mer", "Poisson frais"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=640&q=80",
    mustTry: "Homard thermidor & langoustines",
  },
  {
    id: "kori-restaurant",
    name: "Kori Restaurant",
    cuisine: "fusion-asiatique", cuisineLabel: "Fusion Asiatique", cuisineColor: "#8E44AD",
    city: "Dakar", zone: "Almadies, Dakar",
    coords: [14.7412, -17.507],
    priceMin: 25000, priceMax: 65000,
    rating: 4.9, reviews: 987,
    hours: "19h – 23h30",
    specialty: ["Wagyu A5", "Dim sum raffiné", "Cocktails signature", "Cave à vins"],
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=640&q=80",
    mustTry: "Wagyu tataki & truffe noire",
  },
  {
    id: "tokyo-dakar",
    name: "Tokyo Dakar",
    cuisine: "japonais", cuisineLabel: "Japonais / Sushi", cuisineColor: "#C0392B",
    city: "Dakar", zone: "Plateau, Dakar",
    coords: [14.6712, -17.438],
    priceMin: 15000, priceMax: 40000,
    rating: 4.8, reviews: 876,
    hours: "12h – 23h",
    specialty: ["Sushi premium", "Ramen", "Teppanyaki", "Omakase"],
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=640&q=80",
    mustTry: "Plateau omakase 12 pièces",
  },
  {
    id: "baan-thai-dakar",
    name: "Baan Thai Dakar",
    cuisine: "thai", cuisineLabel: "Thaïlandais", cuisineColor: "#E67E22",
    city: "Dakar", zone: "Almadies, Dakar",
    coords: [14.7401, -17.506],
    priceMin: 12000, priceMax: 25000,
    rating: 4.7, reviews: 654,
    hours: "12h – 22h30",
    specialty: ["Pad Thai", "Tom Yum", "Curry vert", "Végétarien"],
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=640&q=80",
    mustTry: "Curry massaman au poulet",
  },
  {
    id: "china-house-dakar",
    name: "China House Dakar",
    cuisine: "chinois", cuisineLabel: "Chinois", cuisineColor: "#E07B39",
    city: "Dakar", zone: "Plateau, Dakar",
    coords: [14.6701, -17.4391],
    priceMin: 8000, priceMax: 20000,
    rating: 4.3, reviews: 543,
    hours: "11h – 23h",
    specialty: ["Cantonais", "Pékin duck", "Dim sum", "Hot pot"],
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=640&q=80",
    mustTry: "Canard laqué à la pékinoise",
  },
  {
    id: "les-cannibales",
    name: "Les Cannibales",
    cuisine: "international", cuisineLabel: "International / Grillades", cuisineColor: "#E74C3C",
    city: "Dakar", zone: "Almadies, Dakar",
    coords: [14.7395, -17.504],
    priceMin: 18000, priceMax: 35000,
    rating: 4.6, reviews: 1123,
    hours: "12h – 00h",
    specialty: ["Steaks", "Burgers gourmet", "Cocktails", "Terrasse animée"],
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=640&q=80",
    mustTry: "Entrecôte wagyu & frites maison",
  },
  {
    id: "les-alamandiers",
    name: "Les Alamandiers",
    cuisine: "international", cuisineLabel: "International – Saly", cuisineColor: "#16A085",
    city: "Saly", zone: "Saly Portudal, face à la mer",
    coords: [14.4615, -17.0185],
    priceMin: 12000, priceMax: 30000,
    rating: 4.7, reviews: 765,
    hours: "12h – 23h",
    specialty: ["Barbecue sur plage", "Fruits de mer", "Poulet yassa", "Cocktails tropicaux"],
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=640&q=80",
    mustTry: "Barbecue poisson frais face à l'océan",
  },
  {
    id: "baobab-lounge-diamniadio",
    name: "Baobab Lounge",
    cuisine: "fusion-asiatique", cuisineLabel: "Fusion & Lounge", cuisineColor: "#E07B39",
    city: "Diamniadio", zone: "Dakar Arena, Diamniadio",
    coords: [14.7275, -17.1825],
    priceMin: 15000, priceMax: 30000,
    rating: 4.4, reviews: 234,
    hours: "12h – 23h (matchs jusqu'à 01h)",
    specialty: ["Fusion sénégalo-asiatique", "Cocktails JOJ", "Écrans géants"],
    image: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=640&q=80",
    mustTry: "Burger Teranga & cocktail JOJ 2026",
  },
];
