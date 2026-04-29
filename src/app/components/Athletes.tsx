import { useState } from 'react';
import { Search, Medal, Trophy, TrendingUp } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface Athlete {
  id: number;
  name: string;
  country: string;
  sport: string;
  age: number;
  medals: { gold: number; silver: number; bronze: number };
  bio: string;
  flag: string;
}

export function Athletes() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('all');

  const athletes: Athlete[] = [
    {
      id: 1,
      name: 'Aminata Diallo',
      country: 'Sénégal',
      sport: 'Athlétisme',
      age: 17,
      medals: { gold: 2, silver: 1, bronze: 0 },
      bio: 'Championne d\'Afrique junior 100m',
      flag: '🇸🇳',
    },
    {
      id: 2,
      name: 'Kwame Mensah',
      country: 'Ghana',
      sport: 'Natation',
      age: 16,
      medals: { gold: 1, silver: 2, bronze: 1 },
      bio: 'Record national 50m nage libre',
      flag: '🇬🇭',
    },
    {
      id: 3,
      name: 'Fatou Ndiaye',
      country: 'Sénégal',
      sport: 'Lutte',
      age: 18,
      medals: { gold: 3, silver: 0, bronze: 0 },
      bio: 'Triple championne d\'Afrique',
      flag: '🇸🇳',
    },
    {
      id: 4,
      name: 'Ibrahim Camara',
      country: 'Mali',
      sport: 'Basketball',
      age: 17,
      medals: { gold: 1, silver: 1, bronze: 0 },
      bio: 'Meilleur joueur championnat U18',
      flag: '🇲🇱',
    },
    {
      id: 5,
      name: 'Aïcha Touré',
      country: 'Côte d\'Ivoire',
      sport: 'Gymnastique',
      age: 15,
      medals: { gold: 2, silver: 2, bronze: 1 },
      bio: 'Prodige de la gymnastique africaine',
      flag: '🇨🇮',
    },
    {
      id: 6,
      name: 'Mohamed Keita',
      country: 'Guinée',
      sport: 'Football',
      age: 18,
      medals: { gold: 1, silver: 0, bronze: 1 },
      bio: 'Buteur de l\'équipe nationale U19',
      flag: '🇬🇳',
    },
  ];

  const sports = ['all', ...Array.from(new Set(athletes.map(a => a.sport)))];

  const filteredAthletes = athletes.filter(athlete => {
    const matchesSearch = athlete.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         athlete.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSport = selectedSport === 'all' || athlete.sport === selectedSport;
    return matchesSearch && matchesSport;
  });

  const getTotalMedals = (medals: Athlete['medals']) => {
    return medals.gold + medals.silver + medals.bronze;
  };

  return (
    <div className="pt-16 min-h-screen pb-4">
      <div className="bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl mb-2">{t('athletes')}</h1>
          <p className="opacity-90">Découvrez les talents des JOJ 2026</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher un athlète ou pays..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {sports.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedSport === sport
                    ? 'bg-[#22c55e] text-white'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {sport === 'all' ? 'Tous les sports' : sport}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAthletes.map((athlete) => (
            <div
              key={athlete.id}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-full flex items-center justify-center text-white text-2xl flex-shrink-0">
                  {athlete.flag}
                </div>

                <div className="flex-1">
                  <h3 className="text-xl mb-1">{athlete.name}</h3>
                  <div className="text-sm text-muted-foreground mb-2">
                    {athlete.country} • {athlete.age} ans
                  </div>
                  <div className="inline-block bg-[#f97316]/10 text-[#f97316] text-sm px-3 py-1 rounded-full">
                    {athlete.sport}
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4">{athlete.bio}</p>

              <div className="flex items-center justify-between bg-muted rounded-xl p-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Medal className="w-4 h-4 text-[#FFD700]" />
                    <span className="text-sm">{athlete.medals.gold}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Medal className="w-4 h-4 text-[#C0C0C0]" />
                    <span className="text-sm">{athlete.medals.silver}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Medal className="w-4 h-4 text-[#CD7F32]" />
                    <span className="text-sm">{athlete.medals.bronze}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[#22c55e]">
                  <Trophy className="w-4 h-4" />
                  <span>{getTotalMedals(athlete.medals)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAthletes.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>Aucun athlète trouvé</p>
          </div>
        )}

        <div className="mt-8 bg-gradient-to-r from-[#22c55e]/10 to-[#f97316]/10 rounded-xl p-6 border border-border">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-[#22c55e]" />
            <h3 className="text-xl">Actualités</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-background rounded-lg p-3">
              <div className="text-sm text-muted-foreground mb-1">Il y a 2 heures</div>
              <p>Aminata Diallo bat le record national du 100m junior</p>
            </div>
            <div className="bg-background rounded-lg p-3">
              <div className="text-sm text-muted-foreground mb-1">Hier</div>
              <p>L'équipe de basketball du Mali remporte son match de qualification</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
