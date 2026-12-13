# Re-Découverte — Cameroun

**PWA dédiée au tourisme, à la valorisation culturelle et aux sorties urbaines au Cameroun.**

Explorez les 10 régions du Cameroun, leurs ethnies, leur histoire, leur gastronomie et des adresses urbaines vérifiées (restaurants, musées, lieux culturels, événements, sites touristiques).

## Fonctionnalités (V1)

- **Accueil** : destinations proposées, adresses recommandées vérifiées, nouveautés
- **Explorer** : onglets Culture / Urbain, recherche et filtres par région et catégorie
- **Connexion** : profils Habitant local / Touriste (`RD-2026-LOC-XXXX`) et Diaspora (`RD-2026-DIA-XXXX`), mode invité, connexion Google simulée (démo V1)
- **Suivi** : suivi des demandes par code unique `RD-2026-...`
- **PWA installable** : icône sur l'écran d'accueil, mode hors ligne, mises à jour automatiques

## Technologies

- React 19 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- React Router
- Service Worker (cache-first / network-first / stale-while-revalidate)

## Développement local

```bash
npm install
npm run dev
```

L'application est disponible sur `http://localhost:8080`.

## Build de production

```bash
npm run build
npm run preview
```

## Déploiement sur Vercel

1. Poussez ce dépôt sur GitHub sous le nom **Re-Decouverte**.
2. Sur [vercel.com](https://vercel.com), cliquez sur **Add New → Project** et importez le dépôt `Re-Decouverte`.
3. Vercel détecte automatiquement Vite : **Framework Preset = Vite**, **Build Command = `npm run build`**, **Output Directory = `dist`**.
4. Cliquez sur **Deploy**. Aucune variable d'environnement n'est requise pour la V1.
5. Chaque nouveau push sur GitHub déclenche un redéploiement automatique.

Le fichier `vercel.json` contient déjà la réécriture SPA, les en-têtes de sécurité (CSP, HSTS, X-Frame-Options…) et les règles de cache.

## Installation sur mobile (PWA)

- **Android (Chrome)** : ouvrez le site déployé, puis touchez **Installer l'application** (ou menu ⋮ → « Installer l'application »). L'icône **Re-Découverte** apparaît sur l'écran d'accueil.
- **iPhone (Safari)** : touchez **Partager** → **Sur l'écran d'accueil** → **Ajouter**. L'icône apparaît sur l'écran d'accueil.

## Mises à jour

Lorsqu'une nouvelle version est déployée sur Vercel, le Service Worker détecte le changement, vide les anciens caches et sert la nouvelle version dès la prochaine ouverture de l'application — sans réinstallation.

## Identité visuelle

- Crème `#F7F3EB` · Orange `#FF7A00` · Vert `#135B38` · Brun foncé `#332010`
- Polices : Outfit (corps), Baloo 2 (titres), Montserrat (données pratiques)
- Logos officiels dans `public/logo/`, icône PWA dans `public/icons/pwa-icon.png`

## Données

Contenu généralisé et vérifiable uniquement (sources officielles). Les horaires variables sont indiqués « À vérifier auprès de l'établissement ».
