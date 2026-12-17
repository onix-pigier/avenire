# AVENI-RE, refonte

Next.js 16, React 19, Tailwind 4, Motion (ex Framer Motion), GSAP, Three.js. Français et anglais.

    npm install
    npm run dev

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Textes français, textes anglais | `src/i18n/fr.ts`, `src/i18n/en.ts` |
| Montants, bureaux, direction, comptes, contacts | `src/content/site.ts` |
| Actualités, dans les deux langues | `src/content/actualites.ts` |
| Redirections des anciennes adresses | `src/content/anciennes-urls.ts` |
| Couleurs, rayons, échelle de titres | `src/app/globals.css` (`@theme`) |
| Boutons, tuiles, photos, encoches, en-têtes | `src/components/ui.tsx` |
| Pages | `src/app/[lang]/(site)/` |
| Pages d'erreur | `not-found.tsx`, `error.tsx`, `supprimee`, `maintenance` dans `src/app/[lang]/`, puis `src/app/global-error.tsx` et `public/hors-ligne.html` |

## Langues

Le français vit à la racine (`/finances`), l'anglais sous `/en` (`/en/finances`). `src/proxy.ts` fait l'aiguillage.
Dans le code, on écrit toujours l'adresse française avec `<Lien>` ou `<Bouton>` : le préfixe s'ajoute tout seul.
Une clé absente de `en.ts` bloque la compilation.

L'adresse décide toujours de la langue. Pas de géolocalisation : le pays ne dit pas la langue, et Google visite surtout depuis les États-Unis.
Si le navigateur du visiteur est dans l'autre langue, `PropositionLangue.tsx` le lui propose une fois, sans rediriger. Son choix (ce message ou le bouton EN/FR) est gardé six mois dans `aveni_langue`. Seul effet automatique : s'il a choisi l'anglais, taper l'adresse du site ouvre `/en`.

## Charte

- Bleu du logo en couleur dominante. Orange réservé à l'action principale et aux petits repères, jamais en fond de bloc.
- La forme signature est l'encoche : la page mord dans la photo, et le titre s'y pose. Pas de dégradé ni de voile sur les photos. Du texte blanc seulement sur une zone naturellement sombre.
- Boutons : `principal` (orange, un seul par bloc), `contour`, `blanc` sur fond bleu. `LienTexte` pour la troisième place.

## Tester

    npm run build && npm start      # version réelle, à utiliser pour juger la vitesse
    npm run dev                     # développement : chaque page est compilée au premier clic, donc plus lente

Derrière un tunnel (ngrok, Cloudflare) ou depuis un téléphone du réseau local, `next dev` refuse ses scripts aux hôtes inconnus : la page s'affiche mais aucun bouton ne répond. Les hôtes admis sont dans `allowedDevOrigins` (`next.config.ts`). `npm start` n'a pas cette limite.

## Mouvement et chargement

- Écran d'ouverture (`Ouverture.tsx`) : une fois par visite, levé dès que la police et la photo du haut sont là, au plus tard après 1,4 s. Il ne dépend pas de React.
- Entre deux pages (`Chargement.tsx`) : une barre orange part au clic ; au-delà de 400 ms, la silhouette de la page demandée (`Silhouettes.tsx`). Une nouvelle page au gabarit différent : une silhouette, et sa ligne dans `SILHOUETTES`.
- CSS : entrée du hero, parallaxe, barres des comptes, fondu de 180 ms entre pages. Motion : pastilles des sélecteurs, moteur chargé après la page. GSAP : rail des formations, grand écran seulement, et rotation du globe. Three.js : le globe.
- Tout s'arrête si le visiteur a demandé moins d'animations.

## Vitesse : les règles à garder

- `"use client"` seulement pour ce qui réagit au visiteur. Les pages restent des composants serveur, générées à la compilation.
- Le globe : une affiche, puis la 3D quand on s'en approche (jamais en économie de données). Sa carte est une image. Si les zones changent dans `scripts/globe.json` : `node scripts/globe.mjs`, puis refaire `public/globe/affiche.webp`.
- Assistant et bandeau de cookies : seul le bouton part avec la page, le panneau se charge à la demande.
- Photos en WebP. `priorite` sur la photo d'en-tête seulement. Un cadre avec `parallaxe` est en `overflow-clip`, pas `overflow-hidden`.
- Toute photo a une description dans `commun.photos` ; `alt=""` est réservé au décor.

## Documents

`/documents` présente les sept documents téléchargeables du site officiel. Leurs adresses sont les mêmes que sur aveni-re.com.
Pour en ajouter ou en remplacer un :

1. le PDF dans `public/pdf/<slug>.pdf`, et sa ligne dans `DOCUMENTS` (`src/content/site.ts`) ;
2. son titre dans `documents.liste` (`src/i18n/fr.ts` et `en.ts`) ;
3. ses pages en images dans `public/pdf/pages/<slug>/1.webp`, `2.webp`… (1100 px de large). Elles servent de couverture et de lecteur sur téléphone. Sans elles, le lecteur du navigateur prend le relais.

## Photos

`public/photos/` contient des images d'illustration créées par intelligence artificielle. Elles ne montrent ni les locaux, ni les équipes, ni les clients d'AVENI-RE : à remplacer par de vraies photos, sous le même nom.
`public/evenements/` contient les photos d'événements publiées par la compagnie.

## Variables d'environnement

| Variable | Effet |
| --- | --- |
| `NEXT_PUBLIC_URL` | Adresse publique : adresses canoniques, plan du site, aperçus de partage. Facultative sur Vercel, qui donne son domaine de production |
| `NEXT_PUBLIC_EN_LIGNE=1` | Autorise l'indexation et affiche la mention légale au lieu de « Maquette réalisée par onix.dev ». Seulement avec l'accord d'AVENI-RE |
| `MAINTENANCE=1` | Toutes les pages répondent 503 avec la page de maintenance |
| `RESEND_API_KEY`, `DEMANDE_DE`, `DEMANDE_A` | Envoi du formulaire. Sans elles, l'API répond que rien n'est parti |
| `ANTHROPIC_API_KEY`, `ASSISTANT_MODELE` | Réponses de l'assistant rédigées par un modèle. Sans clé, recherche dans les textes du site. Ce mode n'a pas encore été testé avec une vraie clé |

Les variables `NEXT_PUBLIC_…` sont lues à la compilation : après un changement dans Vercel, redéployer.

## Aperçu d'un lien partagé

- Partager l'adresse du domaine de production. Les adresses longues de Vercel (`…-git-main-….vercel.app`) sont protégées par connexion : une messagerie n'y voit que la page de connexion.
- L'image est `public/partage-fr.jpg` ou `partage-en.jpg` (1200 × 630). Un article avec photo utilise la sienne.
- WhatsApp et les autres gardent l'ancien aperçu. Pour vérifier, partager l'adresse avec `?v=2`, ou la relancer dans l'inspecteur de LinkedIn ou de Facebook.
- Icônes : `node scripts/icones.mjs` les refait toutes à partir du logo.

## Cookies

Deux cookies du site : `aveni_choix` (cookies) et `aveni_langue` (langue choisie). YouTube n'est contacté qu'après accord.
Pour ajouter une mesure d'audience : une clé dans `src/lib/consentement.ts`, une ligne dans `Cookies.tsx`, une ligne dans la page `/cookies`.

## Contenus

Le nom, le logo, les photos et les textes d’origine appartiennent à AVENI-RE.
