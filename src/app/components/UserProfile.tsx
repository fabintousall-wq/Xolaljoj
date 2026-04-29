import { useState } from 'react';
import { User, Mail, Lock, Star, History, Bell, LogOut, LogIn } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function UserProfile() {
  const { t } = useLanguage();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setName('');
  };

  const favorites = [
    { id: 1, event: 'Athlétisme - 100m Finale', date: '2026-11-03' },
    { id: 2, event: 'Basketball - Match de groupe', date: '2026-11-04' },
    { id: 3, event: 'Gymnastique - Concours général', date: '2026-11-06' },
  ];

  const history = [
    { id: 1, event: 'Cérémonie d\'ouverture', tickets: 2, amount: 50000 },
    { id: 2, event: 'Athlétisme - Finales', tickets: 1, amount: 10000 },
  ];

  if (!isLoggedIn) {
    return (
      <div className="pt-16 min-h-screen pb-4">
        <div className="bg-gradient-to-r from-[#22c55e] to-[#f97316] text-white py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl mb-2">{t('profile')}</h1>
            <p className="opacity-90">Connectez-vous pour accéder à votre espace</p>
          </div>
        </div>

        <div className="max-w-md mx-auto px-4 py-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setShowLogin(true)}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  showLogin
                    ? 'bg-[#22c55e] text-white'
                    : 'bg-muted text-foreground'
                }`}
              >
                {t('login')}
              </button>
              <button
                onClick={() => setShowLogin(false)}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  !showLogin
                    ? 'bg-[#22c55e] text-white'
                    : 'bg-muted text-foreground'
                }`}
              >
                {t('signup')}
              </button>
            </div>

            {showLogin ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Mot de passe</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white py-3 rounded-xl hover:from-[#16a34a] hover:to-[#15803d] transition-all"
                >
                  Se connecter
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm">Nom complet</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Mot de passe</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white py-3 rounded-xl hover:from-[#16a34a] hover:to-[#15803d] transition-all"
                >
                  S'inscrire
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen pb-4">
      <div className="bg-gradient-to-r from-[#22c55e] to-[#f97316] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2">Mon Profil</h1>
            <p className="opacity-90">{email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Star className="w-6 h-6 text-[#f97316]" />
            <h2 className="text-xl">{t('favorites')}</h2>
          </div>

          {favorites.length > 0 ? (
            <div className="space-y-3">
              {favorites.map((fav) => (
                <div key={fav.id} className="bg-muted rounded-xl p-4">
                  <div className="mb-1">{fav.event}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(fav.date).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              Aucun favori pour le moment
            </p>
          )}
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <History className="w-6 h-6 text-[#22c55e]" />
            <h2 className="text-xl">Historique des achats</h2>
          </div>

          {history.length > 0 ? (
            <div className="space-y-3">
              {history.map((item) => (
                <div key={item.id} className="bg-muted rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="mb-1">{item.event}</div>
                    <div className="text-[#22c55e]">
                      {item.amount.toLocaleString()} FCFA
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {item.tickets} billet{item.tickets > 1 ? 's' : ''}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              Aucun achat pour le moment
            </p>
          )}
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-6 h-6 text-[#f97316]" />
            <h2 className="text-xl">Notifications</h2>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span>Événements favoris</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#22c55e]" />
            </label>
            <label className="flex items-center justify-between">
              <span>Nouveaux résultats</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#22c55e]" />
            </label>
            <label className="flex items-center justify-between">
              <span>Actualités</span>
              <input type="checkbox" className="w-5 h-5 accent-[#22c55e]" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
