# Site statique SEO (FR / EN / AR)

Les pages source (`index.html`, `cabinet.html`, `conseils.html`, `rendez-vous.html`, `acte.html`)
et le contenu (`js/i18n.js`) restent la référence. Le dossier `public/` est **généré** à partir d'eux
et c'est lui que Vercel publie (aucun build sur Vercel : Chromium n'y fonctionne pas).

## Après toute modification (texte, CSS, photo, JS)

```bash
npm run setup     # une seule fois sur la machine : installe Playwright + Chromium
npm run build     # régénère public/ (36 pages, sitemap.xml, robots.txt, llms.txt)
npm run preview   # optionnel : aperçu local de public/
git add -A && git commit -m "…" && git push
```

Sans `npm run build`, le site en ligne ne change pas.

## Réglages (js/i18n.js → CLINIC_CONFIG)

- `reviewsEnabled` : `false` tant qu'il n'y a pas de vrais avis vérifiés dans `reviews.items`.
- `actFaq` / `practicalFaq` : questions de la FAQ (`faq.items[].id`) affichées sur chaque page d'acte.
- `actDuration` : durée d'un acte reprise d'une phrase existante de la FAQ.
- Domaine : `SITE_URL=https://mon-domaine.ma npm run build` (par défaut https://cabinet-dr-sanae-melaim.vercel.app).
