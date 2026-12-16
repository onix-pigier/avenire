# AVENI-RE, refonte

Next.js 16, React 19, Tailwind 4, Motion (ex Framer Motion), GSAP, Three.js.

    npm install
    npm run dev

`npm run dev` et `npm run build` copient d'abord le logo, les photos et les PDF depuis aveni-re.com vers `public/`.
Un fichier déjà présent n'est jamais remplacé : pose le tien sous le même nom pour le changer.
Tant qu'un fichier manque, le site affiche un dessin ou un texte à la place.

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Textes, capacités, bureaux, direction, chiffres | `src/content/site.ts` |
| Actualités | `src/content/actualites.ts` |
| Redirections des anciennes adresses | `src/content/anciennes-urls.ts` |
| Couleurs, rayons, échelle de titres | `src/app/globals.css` (`@theme`) |
| Boutons, tuiles, encoches, icônes | `src/components/ui.tsx` |
| Illustration du port | `src/components/Scene.tsx` |
| Globe | `src/components/Globe3D.tsx` |

## Qui anime quoi

- GSAP : ce qui dépend du défilement (parallaxe du hero, rail des formations, barres).
- Motion : les changements d'état (navigation, onglets, accordéon, formulaire, fondu entre pages).
- Three.js : le globe seulement, chargé à la demande.

Tout s'arrête si le visiteur a demandé moins d'animations.

## Formulaire

`POST /api/demande` envoie un e-mail via Resend. Copier `.env.example` en `.env.local` et remplir les trois variables.
Sans elles, l'API répond que rien n'est parti.
Les deux API sont limitées par adresse IP, en mémoire : passer à Redis si le site tourne sur plusieurs instances.

## Assistant

Il répond à partir de `src/lib/savoir.ts`, construit depuis `src/content`.

- Sans clé : recherche par mots-clés, en français, gratuite.
- Avec `ANTHROPIC_API_KEY` : réponses rédigées par un modèle d’IA, dans la langue de la question, limitées aux mêmes fiches. Si l'API échoue, la recherche prend le relais. Ce mode n'a pas encore été testé avec une vraie clé.

## Mise en ligne

`NEXT_PUBLIC_EN_LIGNE=1` retire le bandeau « proposition » et autorise l'indexation. À faire seulement avec l'accord d'AVENI-RE.

## Statut

Proposition indépendante, non commandée et non validée par AVENI-RE. Le nom, le logo, les photos et les textes d’origine leur appartiennent. Le logo, les photos et les PDF ne sont pas dans ce dépôt.
