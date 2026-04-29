import React, { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Users, ExternalLink, Calendar, Award } from "lucide-react";
import { useNavigate } from "react-router";
import { type Stadium } from "../../data/stadiums";
import { getSportIcon } from "../utils/sportIcons";

const typeBadge: Record<Stadium["type"], { label: string; cls: string }> = {
  outdoor: { label: "OUTDOOR",   cls: "bg-green-500" },
  indoor:  { label: "INDOOR",    cls: "bg-blue-500" },
  aquatic: { label: "AQUATIQUE", cls: "bg-teal-500" },
};

const FALLBACK = "https://placehold.co/640x360/1f2937/9ca3af?text=Stade+JOJ";

interface Props {
  stadium: Stadium;
  compact?: boolean;
  dark: boolean;
}

export function StadiumCard({ stadium, compact = false, dark }: Props) {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);
  const badge = typeBadge[stadium.type];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-3xl overflow-hidden border shadow-lg flex flex-col ${
        compact ? "w-64 shrink-0" : "w-full"
      } ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${compact ? "h-36" : "h-52"}`}>
        <img
          src={imgError ? FALLBACK : stadium.image}
          alt={stadium.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {stadium.isMainVenue && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-md text-white bg-orange-500 shadow flex items-center gap-1">
            <Award className="w-3 h-3" /> Site principal JOJ
          </span>
        )}
        <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-md text-white ${badge.cls}`}>
          {badge.label}
        </span>

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className={`font-black drop-shadow-md ${compact ? "text-base" : "text-xl"}`}>{stadium.name}</h3>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="flex items-center gap-1 text-xs font-medium opacity-90">
              <MapPin className="w-3 h-3" /> {stadium.city}
            </span>
            <span className="flex items-center gap-1 text-xs font-medium opacity-90">
              <Users className="w-3 h-3" /> {stadium.capacity.toLocaleString()} places
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        {!compact && (
          <p className={`text-sm line-clamp-2 ${dark ? "text-gray-400" : "text-gray-500"}`}>
            {stadium.description}
          </p>
        )}

        {/* Sports */}
        <div className="flex flex-wrap gap-1.5">
          {stadium.sports.map(s => {
            const Icon = getSportIcon(s);
            return (
              <span key={s} className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 ${dark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                <Icon className="w-3 h-3 shrink-0" /> {s}
              </span>
            );
          })}
        </div>

        {/* Events */}
        {!compact && stadium.events && (
          <div>
            <p className={`text-xs font-bold uppercase tracking-wide mb-1 ${dark ? "text-gray-500" : "text-gray-400"}`}>
              Événements JOJ
            </p>
            <ul className="space-y-0.5">
              {stadium.events.map(ev => (
                <li key={ev} className={`text-xs font-medium flex items-center gap-1 ${dark ? "text-gray-400" : "text-gray-600"}`}>
                  <span className="w-1 h-1 rounded-full bg-orange-500 shrink-0" /> {ev}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Buttons */}
        {!compact && (
          <div className="flex gap-2 mt-auto pt-2">
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={() => navigate("/schedule")}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-sm font-bold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" /> Voir les événements
            </motion.button>
            <a
              href={`https://maps.google.com/?q=${stadium.coords[0]},${stadium.coords[1]}`}
              target="_blank" rel="noopener noreferrer"
              className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold border transition-colors ${
                dark ? "border-gray-600 text-gray-300 hover:border-white" : "border-gray-300 text-gray-600 hover:border-gray-500"
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5" /> Itinéraire
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
}
