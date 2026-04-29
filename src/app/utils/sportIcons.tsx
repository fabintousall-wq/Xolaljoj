import { Timer, Waves, CircleDot, Shield, Zap, Star, Trophy, Activity } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const SPORT_ICONS: Record<string, LucideIcon> = {
  "Athlétisme":          Timer,
  "Football":            CircleDot,
  "Basketball 3x3":      CircleDot,
  "Basketball 5v5":      CircleDot,
  "Basketball":          CircleDot,
  "Volleyball":          CircleDot,
  "Boxe":                Zap,
  "Natation":            Waves,
  "Plongeon":            Waves,
  "Water-polo":          Waves,
  "Handball":            CircleDot,
  "Judo":                Shield,
  "Taekwondo":           Shield,
  "Rugby à 7":           CircleDot,
  "Nage synchronisée":   Waves,
  "Cérémonie d'ouverture": Star,
  "Cérémonie de clôture":  Trophy,
};

export function getSportIcon(sport: string): LucideIcon {
  return SPORT_ICONS[sport] ?? Activity;
}
