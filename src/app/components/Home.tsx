import { useState, useEffect } from 'react';
import { Calendar, MapPin, Ticket, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'JOJ Dakar 2026',
      subtitle: 'La jeunesse africaine à l\'honneur',
      gradient: 'from-[#22c55e] to-[#16a34a]'
    },
    {
      title: 'Sports & Compétitions',
      subtitle: 'Plus de 30 disciplines sportives',
      gradient: 'from-[#f97316] to-[#ea580c]'
    },
    {
      title: 'Culture & Partage',
      subtitle: 'Découvrez le Sénégal',
      gradient: 'from-[#22c55e] to-[#f97316]'
    }
  ];

  useEffect(() => {
    const targetDate = new Date('2026-11-02T00:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(slideInterval);
  }, []);

  const quickAccess = [
    { icon: Calendar, label: t('program'), page: 'program', color: 'bg-[#22c55e]' },
    { icon: MapPin, label: t('map'), page: 'map', color: 'bg-[#f97316]' },
    { icon: Ticket, label: t('tickets'), page: 'tickets', color: 'bg-[#22c55e]' },
    { icon: Users, label: t('athletes'), page: 'athletes', color: 'bg-[#f97316]' },
  ];

  return (
    <div className="pt-16 min-h-screen">
      <div className="relative h-64 overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`min-w-full h-full bg-gradient-to-r ${slide.gradient} flex items-center justify-center`}
            >
              <div className="text-center text-white px-4">
                <h1 className="text-4xl mb-2">{slide.title}</h1>
                <p className="text-xl opacity-90">{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-[#22c55e] to-[#f97316] rounded-2xl p-6 text-white mb-8">
          <h2 className="text-center text-xl mb-4">{t('countdown')}</h2>
          <div className="grid grid-cols-4 gap-4">
            {Object.entries(timeLeft).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-2">
                  <div className="text-3xl">{value}</div>
                </div>
                <div className="text-sm opacity-90">{t(key)}</div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="text-2xl mb-4">{t('quickAccess')}</h3>
        <div className="grid grid-cols-2 gap-4">
          {quickAccess.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`${item.color} text-white rounded-2xl p-6 flex flex-col items-center gap-3 hover:scale-105 transition-transform`}
              >
                <Icon className="w-10 h-10" />
                <span className="text-lg">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 bg-card rounded-2xl p-6 border border-border">
          <h3 className="text-xl mb-4">Actualités</h3>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-20 h-20 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-lg flex-shrink-0"></div>
              <div>
                <h4 className="mb-1">Cérémonie d'ouverture spectaculaire</h4>
                <p className="text-sm text-muted-foreground">Découvrez le programme de la cérémonie d'ouverture des JOJ 2026</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-20 h-20 bg-gradient-to-br from-[#f97316] to-[#ea580c] rounded-lg flex-shrink-0"></div>
              <div>
                <h4 className="mb-1">Record de participants</h4>
                <p className="text-sm text-muted-foreground">Plus de 4000 jeunes athlètes attendus à Dakar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
