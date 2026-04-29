import { useState } from 'react';
import { Calendar, MapPin, Star, Filter, Clock } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface Event {
  id: number;
  sport: string;
  event: string;
  date: string;
  time: string;
  location: string;
  favorite: boolean;
}

export function Program() {
  const { t } = useLanguage();
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const [events, setEvents] = useState<Event[]>([
    {
      id: 1,
      sport: 'Athlétisme',
      event: '100m Hommes - Finale',
      date: '2026-11-03',
      time: '18:00',
      location: 'Stade Léopold Sédar Senghor',
      favorite: false,
    },
    {
      id: 2,
      sport: 'Natation',
      event: '50m Nage Libre - Qualifications',
      date: '2026-11-03',
      time: '09:00',
      location: 'Piscine Olympique Dakar',
      favorite: false,
    },
    {
      id: 3,
      sport: 'Basketball',
      event: 'Match de groupe A',
      date: '2026-11-04',
      time: '15:30',
      location: 'Dakar Arena',
      favorite: true,
    },
    {
      id: 4,
      sport: 'Football',
      event: 'Quart de finale',
      date: '2026-11-05',
      time: '20:00',
      location: 'Stade Abdoulaye Wade',
      favorite: false,
    },
    {
      id: 5,
      sport: 'Gymnastique',
      event: 'Concours général - Femmes',
      date: '2026-11-06',
      time: '14:00',
      location: 'Centre Sportif Diamniadio',
      favorite: true,
    },
    {
      id: 6,
      sport: 'Lutte',
      event: 'Catégorie 65kg',
      date: '2026-11-07',
      time: '16:00',
      location: 'Arène Nationale',
      favorite: false,
    },
  ]);

  const sports = ['all', ...Array.from(new Set(events.map(e => e.sport)))];
  const dates = ['all', ...Array.from(new Set(events.map(e => e.date)))];
  const locations = ['all', ...Array.from(new Set(events.map(e => e.location)))];

  const toggleFavorite = (id: number) => {
    setEvents(events.map(event =>
      event.id === id ? { ...event, favorite: !event.favorite } : event
    ));
  };

  const filteredEvents = events.filter(event => {
    if (selectedSport !== 'all' && event.sport !== selectedSport) return false;
    if (selectedDate !== 'all' && event.date !== selectedDate) return false;
    if (selectedLocation !== 'all' && event.location !== selectedLocation) return false;
    return true;
  });

  return (
    <div className="pt-16 min-h-screen pb-4">
      <div className="bg-gradient-to-r from-[#22c55e] to-[#f97316] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl mb-2">{t('program')}</h1>
          <p className="opacity-90">Tous les événements des JOJ Dakar 2026</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full bg-muted hover:bg-muted/80 rounded-xl p-4 flex items-center justify-between mb-4"
        >
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            <span>{t('filter')}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {filteredEvents.length} événements
          </span>
        </button>

        {showFilters && (
          <div className="bg-card border border-border rounded-xl p-4 mb-4 space-y-4">
            <div>
              <label className="block text-sm mb-2">{t('sport')}</label>
              <select
                value={selectedSport}
                onChange={(e) => setSelectedSport(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-muted border-0"
              >
                <option value="all">Tous les sports</option>
                {sports.filter(s => s !== 'all').map(sport => (
                  <option key={sport} value={sport}>{sport}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">{t('date')}</label>
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-muted border-0"
              >
                <option value="all">Toutes les dates</option>
                {dates.filter(d => d !== 'all').map(date => (
                  <option key={date} value={date}>{new Date(date).toLocaleDateString('fr-FR')}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">{t('location')}</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-muted border-0"
              >
                <option value="all">Tous les lieux</option>
                {locations.filter(l => l !== 'all').map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-card border border-border rounded-xl p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="inline-block bg-[#22c55e] text-white text-xs px-3 py-1 rounded-full mb-2">
                    {event.sport}
                  </div>
                  <h3 className="text-lg mb-1">{event.event}</h3>
                </div>
                <button
                  onClick={() => toggleFavorite(event.id)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <Star
                    className={`w-5 h-5 ${event.favorite ? 'fill-[#f97316] text-[#f97316]' : 'text-muted-foreground'}`}
                  />
                </button>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(event.date).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>Aucun événement ne correspond aux filtres sélectionnés</p>
          </div>
        )}
      </div>
    </div>
  );
}
