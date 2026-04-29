import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import { translations } from "../utils/i18n";
import { Settings, Star, Bell, Wifi, ChevronRight, LogOut, CheckCircle, Crown, Camera, Pencil } from "lucide-react";
import { useNotification } from "../hooks/useNotification";
import { supabase } from "../lib/supabase";

export const Profile = () => {
  const { theme, language, isPremium, setPremium, isOffline, toggleOffline, notificationsEnabled, toggleNotifications, syncFromProfile } = useAppContext();
  const { user, profile, signOut, updateProfile, uploadAvatar } = useAuth();
  const t = translations[language];
  const { showNotification } = useNotification();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editName, setEditName] = useState(profile?.full_name ?? "");
  const [saving, setSaving] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);

  const displayName = profile?.full_name ?? user?.email?.split("@")[0] ?? "Utilisateur";
  const displayEmail = profile?.email ?? user?.email ?? "";
  const initials = displayName.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);

  const handleSaveProfile = async () => {
    setSaving(true);
    const { error } = await updateProfile({ full_name: editName });
    setSaving(false);
    if (error) {
      showNotification("Erreur lors de la sauvegarde", { type: "error" });
    } else {
      setEditMode(false);
      showNotification("Profil mis à jour", { type: "success" });
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUploading(true);
    const { error } = await uploadAvatar(file);
    setAvatarUploading(false);
    if (error) showNotification("Erreur d'upload", { type: "error" });
    else showNotification("Photo mise à jour", { type: "success" });
  };

  const handlePremiumActivate = async () => {
    setPremium(true);
    await updateProfile({ is_premium: true });
    setShowPremiumModal(false);
    showNotification("Premium activé !", { type: "success" });
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const dark = theme === "dark";

  return (
    <div className="max-w-md mx-auto px-4 py-8 pb-24">
      <div className="flex items-center justify-between mb-8">
        <h1 className={`text-3xl md:text-4xl font-black uppercase tracking-tight ${dark ? "text-white" : "text-gray-900"}`}>
          {t.profile}
        </h1>
        {isPremium && (
          <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white p-2 rounded-full shadow-lg">
            <Crown className="w-5 h-5" />
          </div>
        )}
      </div>

      {/* Avatar + nom */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative mb-4">
          {profile?.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={displayName}
              className={`w-24 h-24 rounded-full object-cover border-4 shadow-inner ${dark ? "border-gray-700" : "border-white"}`}
            />
          ) : (
            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold shadow-inner border-4 ${dark ? "bg-gray-800 text-white border-gray-700" : "bg-gray-100 text-gray-900 border-white"}`}>
              {avatarUploading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-6 h-6 rounded-full border-2 border-orange-500 border-t-transparent" />
              ) : initials}
            </div>
          )}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-lg hover:bg-orange-600 transition-colors"
          >
            <Camera className="w-4 h-4" />
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
        </div>

        {editMode ? (
          <div className="flex items-center gap-2 w-full max-w-xs">
            <input
              value={editName}
              onChange={e => setEditName(e.target.value)}
              className={`flex-1 px-3 py-2 rounded-xl border outline-none focus:border-green-500 text-center font-bold ${dark ? "bg-gray-800 border-gray-700 text-white" : "bg-gray-50 border-gray-300 text-gray-900"}`}
            />
            <button onClick={handleSaveProfile} disabled={saving} className="px-3 py-2 rounded-xl bg-green-500 text-white font-bold text-sm hover:bg-green-600 disabled:opacity-60">
              {saving ? "..." : t.save}
            </button>
            <button onClick={() => setEditMode(false)} className={`px-3 py-2 rounded-xl font-bold text-sm ${dark ? "bg-gray-700 text-gray-300" : "bg-gray-200 text-gray-600"}`}>
              {t.cancel}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <h2 className={`text-2xl font-black ${dark ? "text-white" : "text-gray-900"}`}>{displayName}</h2>
            <button onClick={() => { setEditName(profile?.full_name ?? ""); setEditMode(true); }} className="text-gray-400 hover:text-orange-500 transition-colors">
              <Pencil className="w-4 h-4" />
            </button>
          </div>
        )}
        <p className={`text-sm font-bold mt-1 ${dark ? "text-gray-400" : "text-gray-500"}`}>{displayEmail}</p>
      </div>

      {/* Bannière Premium */}
      {!isPremium && (
        <motion.div
          whileHover={{ scale: 1.02 }}
          onClick={() => setShowPremiumModal(true)}
          className={`mb-8 p-6 rounded-3xl cursor-pointer relative overflow-hidden shadow-lg border ${dark ? "bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700" : "bg-gradient-to-br from-white to-gray-50 border-gray-200"}`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-green-500/20 rounded-full blur-3xl" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-orange-500 flex items-center justify-center text-white shadow-inner">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`font-black text-lg ${dark ? "text-white" : "text-gray-900"}`}>{t.premium_title}</h3>
              <p className={`text-sm font-medium mt-1 ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Débloquez toutes les fonctionnalités et profitez d'une expérience sans pub.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Paramètres */}
      <div className="space-y-3">
        <ToggleRow icon={<Bell className="w-5 h-5" />} iconClass={dark ? "bg-gray-700 text-orange-400" : "bg-orange-100 text-orange-600"} label="Notifications" value={notificationsEnabled} onToggle={async () => { toggleNotifications(); await updateProfile({ notifications_enabled: !notificationsEnabled }); }} dark={dark} />
        <ToggleRow icon={<Wifi className="w-5 h-5" />} iconClass={dark ? "bg-gray-700 text-blue-400" : "bg-blue-100 text-blue-600"} label="Mode Hors Ligne" value={isOffline} onToggle={toggleOffline} dark={dark} />

        <div className={`p-4 rounded-3xl border shadow-sm flex items-center justify-between cursor-pointer ${dark ? "bg-gray-800 border-gray-700 hover:bg-gray-700" : "bg-white border-gray-100 hover:bg-gray-50"}`}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${dark ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-600"}`}><Settings className="w-5 h-5" /></div>
            <span className={`font-bold ${dark ? "text-white" : "text-gray-900"}`}>{t.account_settings}</span>
          </div>
          <ChevronRight className={`w-5 h-5 ${dark ? "text-gray-500" : "text-gray-400"}`} />
        </div>

        <button
          onClick={handleSignOut}
          className={`w-full p-4 rounded-3xl border shadow-sm flex items-center gap-3 cursor-pointer mt-4 ${dark ? "bg-gray-800 border-gray-700 text-red-400 hover:bg-gray-700" : "bg-white border-red-100 text-red-500 hover:bg-red-50"}`}
        >
          <div className="p-2 rounded-xl bg-red-100/10"><LogOut className="w-5 h-5" /></div>
          <span className="font-bold">{t.logout}</span>
        </button>
      </div>

      {/* Modal Premium */}
      <AnimatePresence>
        {showPremiumModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className={`w-full max-w-md p-8 rounded-[2rem] shadow-2xl overflow-hidden relative ${dark ? "bg-gray-900 border border-gray-800" : "bg-white"}`}>
              <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-br from-green-500/20 via-orange-500/20 to-transparent pointer-events-none" />
              <div className="text-center relative z-10 mb-8 mt-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-orange-500 flex items-center justify-center text-white shadow-xl mx-auto mb-6">
                  <Star className="w-10 h-10" />
                </div>
                <h2 className={`text-3xl font-black mb-2 ${dark ? "text-white" : "text-gray-900"}`}>Xolal Premium</h2>
                <p className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>L'expérience ultime des JOJ 2026.</p>
              </div>
              <div className="space-y-4 mb-8 relative z-10">
                {["Notifications avancées et personnalisées", "Recommandations intelligentes par Ayo", "Navigation optimisée sans publicité", "Suggestions prioritaires pour les billets"].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className={`text-sm font-bold ${dark ? "text-gray-300" : "text-gray-700"}`}>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 relative z-10">
                <button onClick={handlePremiumActivate} className="w-full py-4 rounded-full font-black text-white bg-gradient-to-r from-green-500 to-orange-500 hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/30">
                  {t.subscribe}
                </button>
                <button onClick={() => setShowPremiumModal(false)} className={`w-full py-4 rounded-full font-bold transition-colors ${dark ? "text-gray-400 hover:bg-gray-800" : "text-gray-500 hover:bg-gray-100"}`}>
                  Non merci
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function ToggleRow({ icon, iconClass, label, value, onToggle, dark }: { icon: React.ReactNode; iconClass: string; label: string; value: boolean; onToggle: () => void; dark: boolean }) {
  return (
    <div className={`p-4 rounded-3xl border shadow-sm flex items-center justify-between ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}>
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl ${iconClass}`}>{icon}</div>
        <span className={`font-bold ${dark ? "text-white" : "text-gray-900"}`}>{label}</span>
      </div>
      <button onClick={onToggle} className={`w-12 h-6 rounded-full transition-colors relative ${value ? "bg-green-500" : (dark ? "bg-gray-700" : "bg-gray-300")}`}>
        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${value ? "translate-x-6" : "translate-x-1"}`} />
      </button>
    </div>
  );
}
