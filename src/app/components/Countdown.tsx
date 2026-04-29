import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { translations } from "../utils/i18n";

export const Countdown = () => {
  const { theme, language } = useAppContext();
  const t = translations[language];

  // Target date: Dakar YOG 2026 (Oct 31, 2026 for example)
  const targetDate = new Date("2026-10-31T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const timeUnits = [
    { label: t.days, value: timeLeft.days },
    { label: t.hours, value: timeLeft.hours },
    { label: t.minutes, value: timeLeft.minutes },
    { label: t.seconds, value: timeLeft.seconds },
  ];

  return (
    <div className={`p-6 rounded-3xl backdrop-blur-md shadow-2xl ${theme === "dark" ? "bg-black/40 border border-white/10" : "bg-white/80 border border-gray-200"} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-orange-500/10 pointer-events-none" />
      <h2 className="text-xl md:text-2xl font-black text-center mb-6 uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-orange-500">
        {t.countdown}
      </h2>
      <div className="flex justify-center gap-3 md:gap-6">
        {timeUnits.map((unit, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 200 }}
              className={`w-16 h-16 md:w-24 md:h-24 flex items-center justify-center rounded-2xl md:rounded-3xl shadow-lg ${
                theme === "dark" 
                  ? "bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 text-white" 
                  : "bg-gradient-to-b from-white to-gray-100 border border-gray-200 text-gray-900"
              }`}
            >
              <span className="text-3xl md:text-5xl font-black tracking-tighter tabular-nums">
                {String(Math.max(0, unit.value)).padStart(2, '0')}
              </span>
            </motion.div>
            <span className={`text-xs md:text-sm font-bold uppercase tracking-wider ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
