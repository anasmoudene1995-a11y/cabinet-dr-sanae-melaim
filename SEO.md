# Site statique SEO (FR / EN / AR)

## En bref

**Il n'y a aucune commande à lancer.** On modifie les fichiers du site, on fait `git push`,
et Vercel met le site en ligne à jour tout seul, en 1 à 2 minutes environ.

## Ce qui se passe à chaque push

1. Vercel récupère le code et installe ce qui est nécessaire (`npm install`).
2. Vercel lance `npm run build` (fichier `scripts/build.mjs`) :
   - chaque page (accueil, la gynécologue, conseils, rendez-vous, et une page par acte)
     est construite dans les 3 langues : `/fr/`, `/en/` et `/ar/` (en arabe : de droite à gauche) ;
   - pour cela, le build exécute **les mêmes fichiers** que le navigateur (`js/i18n.js` et `js/app.js`)
     avec jsdom, un « navigateur sans écran » écrit en JavaScript : le design reste donc identique ;
   - il ajoute pour Google et les moteurs d'IA : titre, description, liens entre langues,
     données structurées (cabinet, médecin, actes, FAQ), `sitemap.xml`, `robots.txt` et `llms.txt`.
3. Vercel publie le résultat (dossier `public/`, créé pendant le build et jamais commité).

Si le build échoue (par exemple à cause d'une erreur dans `js/i18n.js`), Vercel garde l'ancienne version
en ligne et affiche le déploiement en rouge (« Failed ») dans GitHub et dans Vercel.

## Où modifier quoi

- Textes, horaires, téléphone, actes et FAQ : `js/i18n.js`
- Design : `css/styles.css` et les pages `.html` à la racine
- Photos : `assets/images/`

Les pages `.html` à la racine restent les modèles : on peut toujours les ouvrir directement pour travailler.
Les anciennes adresses (`index.html`, `cabinet.html`, `acte.html?id=…`) sont redirigées (301) vers `/fr/…`.

## Réglages utiles (dans `js/i18n.js`, bloc `CLINIC_CONFIG`)

- `reviewsEnabled` : laisser `false` tant qu'il n'y a pas de **vrais** avis vérifiés dans `reviews.items`.
- `actFaq` / `practicalFaq` : questions de la FAQ (`faq.items[].id`) affichées sur chaque page d'acte.
- `actDuration` : durée d'un acte, reprise d'une phrase existante de la FAQ.

## Domaine

L'adresse du site utilisée dans les liens SEO est `https://cabinet-dr-sanae-melaim.vercel.app`.
Le jour où un nom de domaine est acheté : dans Vercel → Settings → Environment Variables,
ajouter `SITE_URL` = `https://le-nouveau-domaine.ma`, puis relancer un déploiement.

## Pour tester en local (facultatif)

```bash
npm install
npm run preview   # construit public/ puis l'affiche sur http://localhost:3000
```
