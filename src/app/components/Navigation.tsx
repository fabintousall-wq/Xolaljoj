import { Home, Calendar, Ticket, MapPin, Users, User, Moon, Sun, Globe } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { useTheme } from './ThemeProvider';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: 'home', icon: Home, label: t('home') },
    { id: 'program', icon: Calendar, label: t('program') },
    { id: 'tickets', icon: Ticket, label: t('tickets') },
    { id: 'map', icon: MapPin, label: t('map') },
    { id: 'athletes', icon: Users, label: t('athletes') },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/src/imports/Fichier_3.png" alt="Xolal JOJ" className="h-10" />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'fr' | 'en' | 'wo')}
              className="px-3 py-1.5 rounded-lg bg-muted text-foreground border-0 text-sm"
            >
              <option value="fr">FR</option>
              <option value="en">EN</option>
              <option value="wo">WO</option>
            </select>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label={t('darkMode')}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            <button
              onClick={() => onNavigate('profile')}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-t border-border">
        <div className="max-w-7xl mx-auto px-2 h-16 flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${
                  isActive
                    ? 'text-[#22c55e]'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
