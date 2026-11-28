# REDGO Sahel — Site Web Officiel

Site web officiel de **REDGO Sahel**, la plateforme locale de livraison et de mobilité à **M'Saken** et **Messaadine**, Tunisie.

## Technologies

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**

## Pages disponibles

- `/` — Accueil (Hero, Services, Fonctionnalités GPS & Paiement, Aperçu Comment ça marche, Téléchargement)
- `/services` — REDGO Food, Courses REDGO (2.500 DT livraison), REDGO Mobility (Scooter Taxi & Colis)
- `/how-it-works` — Guide d'utilisation étape par étape
- `/drivers` — Espace Chauffeur & formulaire de candidature (mode démonstration)
- `/partners` — Partenaires commerciaux & formulaire de contact (mode démonstration)
- `/faq` — FAQ Clients & Chauffeurs avec support
- `/contact` — Coordonnées & formulaire de contact (mode démonstration)
- `/privacy` — Politique de confidentialité (prête pour Google Play Console, avec mentions `À CONFIRMER`)
- `/terms` — Conditions d'utilisation (avec mentions `À CONFIRMER`)

## Installation & Développement local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Build de production

```bash
npm run build
npm start
```

## Déploiement sur Vercel

1. Pousser le code sur le dépôt GitHub `https://github.com/MOUAYEDSB/redgo-web`.
2. Connecter le dépôt à [Vercel](https://vercel.com/new).
3. Laisser le framework détecté automatiquement (**Next.js**).
4. Cliquer sur **Deploy**.
5. Configurer le domaine personnalisé (`redgo.tn`) dans les paramètres du projet Vercel.

## Configuration restante

- Mettre à jour `PLAY_STORE_URL` et `APP_STORE_URL` dans `src/lib/utils.ts` dès que les fiches stores seront publiées.
- Connecter les formulaires (`/drivers`, `/partners`, `/contact`) à un backend ou service email (Resend, Formspree, API).
- Compléter les mentions marquées `À CONFIRMER` sur `/privacy` et `/terms` avec les informations légales définitives.
