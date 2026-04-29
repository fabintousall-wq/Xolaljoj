import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useAppContext } from "../context/AppContext";
import { translations } from "../utils/i18n";
import logoImg from "../../imports/Fichier_3.png";
import { Mail, Lock, User } from "lucide-react";

export const Register = () => {
  const { signUp } = useAuth();
  const { theme, language } = useAppContext();
  const t = translations[language];
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await signUp(email, password, fullName);
    if (error) {
      setError(error);
      setLoading(false);
    } else {
      navigate("/");
    }
  };

  const dark = theme === "dark";

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center px-4 ${dark ? "bg-gray-900" : "bg-gray-50"}`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`w-full max-w-md p-8 rounded-[2rem] shadow-2xl border ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}
      >
        <div className="flex justify-center mb-8">
          <img src={logoImg} alt="Xolal JOJ" className="h-12 w-auto" />
        </div>

        <h1 className={`text-2xl font-black text-center mb-1 ${dark ? "text-white" : "text-gray-900"}`}>{t.register_title}</h1>
        <p className={`text-sm text-center mb-8 ${dark ? "text-gray-400" : "text-gray-500"}`}>{t.register_subtitle}</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${dark ? "text-gray-500" : "text-gray-400"}`} />
            <input
              type="text"
              required
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder={t.full_name}
              className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none transition-colors focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white placeholder-gray-500" : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"}`}
            />
          </div>

          <div className="relative">
            <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${dark ? "text-gray-500" : "text-gray-400"}`} />
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder={t.email}
              className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none transition-colors focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white placeholder-gray-500" : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"}`}
            />
          </div>

          <div className="relative">
            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${dark ? "text-gray-500" : "text-gray-400"}`} />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={t.password}
              className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none transition-colors focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white placeholder-gray-500" : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"}`}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full font-black text-white bg-gradient-to-r from-green-500 to-orange-500 hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? t.signing_up : t.register}
          </motion.button>
        </form>

        <p className={`mt-6 text-center text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>
          <Link to="/login" className="text-orange-500 hover:underline">{t.already_account}</Link>
        </p>
      </motion.div>
    </div>
  );
};
