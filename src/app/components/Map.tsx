import { useState } from 'react';
import { MapPin, Hotel, UtensilsCrossed, Train, Navigation, Star } from 'lucide-react';
import { useLanguage } from './LanguageContext';

type Category = 'all' | 'stadiums' | 'hotels' | 'restaurants' | 'transport';

export function Map() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const locations = {
    stadiums: [
      { id: 1, name: 'Stade Léopold Sédar Senghor', city: 'Dakar', lat: 14.7167, lng: -17.4677 },
      { id: 2, name: 'Dakar Arena', city: 'Diamniadio', lat: 14.7213, lng: -17.1858 },
      { id: 3, name: 'Stade Abdoulaye Wade', city: 'Diamniadio', lat: 14.7200, lng: -17.1900 },
      { id: 4, name: 'Piscine Olympique Dakar', city: 'Dakar', lat: 14.7150, lng: -17.4600 },
    ],
    hotels: [
      { id: 5, name: 'Radisson Blu', city: 'Dakar', rating: 5, lat: 14.7167, lng: -17.4500 },
      { id: 6, name: 'Pullman Teranga', city: 'Dakar', rating: 5, lat: 14.7100, lng: -17.4600 },
      { id: 7, name: 'Royal Saly', city: 'Saly', rating: 4, lat: 14.4500, lng: -17.0833 },
      { id: 8, name: 'Onomo Hotel', city: 'Diamniadio', rating: 3, lat: 14.7200, lng: -17.1800 },
    ],
    restaurants: [
      { id: 9, name: 'Chez Loutcha', city: 'Dakar', cuisine: 'Sénégalaise', lat: 14.7180, lng: -17.4650 },
      { id: 10, name: 'La Calebasse', city: 'Dakar', cuisine: 'Africaine', lat: 14.7150, lng: -17.4700 },
      { id: 11, name: 'Le Djembé', city: 'Saly', cuisine: 'International', lat: 14.4480, lng: -17.0850 },
    ],
    transport: [
      { id: 12, name: 'Gare Routière Colobane', type: 'Bus', city: 'Dakar', lat: 14.7200, lng: -17.4550 },
      { id: 13, name: 'Station TER Diamniadio', type: 'Train', city: 'Diamniadio', lat: 14.7210, lng: -17.1870 },
      { id: 14, name: 'Aéroport Blaise Diagne', type: 'Aéroport', city: 'Diass', lat: 14.6700, lng: -17.0733 },
    ],
  };

  const categories = [
    { id: 'all' as Category, label: 'Tout', icon: MapPin, color: 'bg-[#22c55e]' },
    { id: 'stadiums' as Category, label: 'Stades', icon: MapPin, color: 'bg-[#f97316]' },
    { id: 'hotels' as Category, label: t('hotels'), icon: Hotel, color: 'bg-[#22c55e]' },
    { id: 'restaurants' as Category, label: t('restaurants'), icon: UtensilsCrossed, color: 'bg-[#f97316]' },
    { id: 'transport' as Category, label: t('transport'), icon: Train, color: 'bg-[#22c55e]' },
  ];

  const getFilteredLocations = () => {
    if (selectedCategory === 'all') {
      return Object.values(locations).flat();
    }
    return locations[selectedCategory] || [];
  };

  return (
    <div className="pt-16 min-h-screen pb-4">
      <div className="bg-gradient-to-r from-[#22c55e] to-[#f97316] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl mb-2">{t('map')}</h1>
          <p className="opacity-90">Découvrez les lieux et services</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? `${category.color} text-white`
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
          <div className="h-64 bg-gradient-to-br from-[#22c55e]/20 to-[#f97316]/20 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <Navigation className="w-16 h-16 text-muted-foreground" />
            </div>
            <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg px-3 py-2 shadow-lg">
              <div className="text-sm">Dakar, Sénégal</div>
            </div>
            {getFilteredLocations().slice(0, 5).map((location, index) => (
              <button
                key={location.id}
                onClick={() => setSelectedLocation(location.name)}
                className="absolute bg-[#f97316] w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
                style={{
                  left: `${20 + index * 15}%`,
                  top: `${30 + (index % 2) * 30}%`,
                }}
              >
                <MapPin className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {getFilteredLocations().map((location) => (
            <div
              key={location.id}
              className={`bg-card border rounded-xl p-4 transition-all cursor-pointer ${
                selectedLocation === location.name
                  ? 'border-[#22c55e] shadow-lg'
                  : 'border-border hover:shadow-md'
              }`}
              onClick={() => setSelectedLocation(location.name)}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="mb-1">{location.name}</h3>
                  <div className="text-sm text-muted-foreground mb-2">
                    📍 {location.city}
                  </div>

                  {'rating' in location && (
                    <div className="flex items-center gap-1">
                      {Array.from({ length: location.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#f97316] text-[#f97316]" />
                      ))}
                    </div>
                  )}

                  {'cuisine' in location && (
                    <div className="inline-block bg-[#f97316]/10 text-[#f97316] text-xs px-2 py-1 rounded-full">
                      {location.cuisine}
                    </div>
                  )}

                  {'type' in location && (
                    <div className="inline-block bg-[#22c55e]/10 text-[#22c55e] text-xs px-2 py-1 rounded-full">
                      {location.type}
                    </div>
                  )}
                </div>

                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <Navigation className="w-5 h-5 text-[#22c55e]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
