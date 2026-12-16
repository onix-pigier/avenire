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

## Charte

- Bleu du logo en couleur dominante. Orange réservé à l'action principale et aux petits repères, jamais en fond de bloc.
- La forme signature est l'encoche : la page mord dans la photo, et le titre s'y pose. Pas de dégradé ni de voile sur les photos. Du texte blanc seulement sur une zone naturellement sombre.
- Boutons : `principal` (orange, un seul par bloc), `contour`, `blanc` sur fond bleu. `LienTexte` pour la troisième place.

## Mouvement et chargement

- Écran d'ouverture : une fois par visite, il suit les polices et les images visibles (`Chargement.tsx`).
- Entre deux pages : barre orange en haut, puis silhouette de page si l'attente dure.
- GSAP : entrée du hero, parallaxe des photos, rail des formations, barres des comptes. Motion : changements d'état. Three.js : le globe, chargé à la demande.
- Tout s'arrête si le visiteur a demandé moins d'animations.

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
| `NEXT_PUBLIC_URL` | Adresse publique : adresses canoniques, plan du site, aperçus de partage |
| `NEXT_PUBLIC_EN_LIGNE=1` | Retire le bandeau « proposition » et autorise l'indexation. Seulement avec l'accord d'AVENI-RE |
| `MAINTENANCE=1` | Toutes les pages répondent 503 avec la page de maintenance |
| `RESEND_API_KEY`, `DEMANDE_DE`, `DEMANDE_A` | Envoi du formulaire. Sans elles, l'API répond que rien n'est parti |
| `ANTHROPIC_API_KEY`, `ASSISTANT_MODELE` | Réponses de l'assistant rédigées par un modèle. Sans clé, recherche dans les textes du site. Ce mode n'a pas encore été testé avec une vraie clé |

## Cookies

Un seul cookie du site, `aveni_choix`. YouTube n'est contacté qu'après accord.
Pour ajouter une mesure d'audience : une clé dans `src/lib/consentement.ts`, une ligne dans `Cookies.tsx`, une ligne dans la page `/cookies`.

## Contenus

Le nom, le logo, les photos et les textes d’origine appartiennent à AVENI-RE.
