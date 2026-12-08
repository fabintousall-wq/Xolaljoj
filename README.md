# Xolal JOJ

**Prototype d'application web et mobile autour des Jeux Olympiques de la Jeunesse (JOJ) Dakar 2026.**

Xolal JOJ explore une expérience numérique qui rassemble, dans une interface unique, des informations et services utiles au public : programme des compétitions, lieux, athlètes, billetterie et compte utilisateur.

> **Statut : prototype de démonstration.** Ce dépôt n'est pas présenté comme une application officielle des organisateurs. Certains contenus (événements, profils, lieux et tarifs) sont des données d'exemple intégrées à l'interface.

## Aperçu du concept

- **Accueil** : accès rapide aux principales rubriques.
- **Programme** : consultation des événements avec filtres par sport, date et lieu, et possibilité d'ajouter des favoris.
- **Carte** : repérage de lieux liés à l'expérience des Jeux, notamment les sites sportifs, hébergements, restaurants et transports.
- **Billetterie** : démonstration du parcours de sélection d'un événement et de génération d'un QR code fictif.
- **Athlètes** : consultation et recherche de profils de démonstration.
- **Compte et profil** : structure d'authentification et de gestion de profil connectée à Supabase.
- **Assistant d'information** : réponses prédéfinies aux questions courantes.
- **Accessibilité linguistique** : interface prévue en français, anglais et wolof.
- **Personnalisation** : thèmes clair et sombre.

## Maquette et ressources

- [Maquette du projet sur Figma](https://www.figma.com/design/X8Z2nQewIcoMNQtRYqQ71R/Xolal-JOJ-app-development)
- [Code source sur GitHub](https://github.com/fabintousall-wq/Xolaljoj)

## Technologies

- React 18
- TypeScript
- Vite
- React Router
- Supabase (authentification et données de profil)
- Material UI, Radix UI et Tailwind CSS
- Motion pour certaines transitions et animations

## Lancer le projet en local

Prérequis : Node.js et npm.

```bash
npm install
npm run dev
```

Pour générer la version de production :

```bash
npm run build
```

## Configuration Supabase

Le client utilise les variables suivantes :

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Renseigner ces variables dans un fichier local `.env.local` à partir du modèle `.env.example`. La clé `sb_publishable` / anon est destinée à l'usage côté client ; ne jamais placer de clé `service_role` ou de secret serveur dans une variable `VITE_*`. Les règles RLS et les autorisations de la base doivent être configurées avant tout usage réel.

## À garder en tête

Ce dépôt documente un prototype front-end. Le parcours de billetterie et le QR code sont simulés, et les données d'exemple ne doivent pas être utilisées comme informations officielles ou en temps réel. Toute mise en production nécessiterait notamment la validation des données, des intégrations métier et des règles de sécurité Supabase.
