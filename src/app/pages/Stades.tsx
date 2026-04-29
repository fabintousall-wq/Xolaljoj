import React from "react";
import { useAppContext } from "../context/AppContext";
import { stadiums } from "../../data/stadiums";
import { StadiumCard } from "../components/StadiumCard";

export const Stades = () => {
  const { theme } = useAppContext();
  const dark = theme === "dark";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
      <h1 className={`text-3xl md:text-4xl font-black uppercase tracking-tight mb-2 ${dark ? "text-white" : "text-gray-900"}`}>
        Stades JOJ 2026
      </h1>
      <p className={`text-sm mb-8 ${dark ? "text-gray-400" : "text-gray-500"}`}>
        {stadiums.length} sites officiels — Dakar & Diamniadio
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {stadiums.map(s => (
          <StadiumCard key={s.id} stadium={s} dark={dark} />
        ))}
      </div>
    </div>
  );
};
