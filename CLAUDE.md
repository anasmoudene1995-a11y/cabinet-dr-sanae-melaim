# CLAUDE.md

Site vitrine du cabinet du **Dr Sanae Melaim**, gynécologue obstétricienne à Fès (Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle).
Site **statique généré** en trois langues (FR / EN / AR avec RTL), HTML/CSS/JS vanilla, déployé sur Vercel.

## Commandes

```bash
npm run build      # génère dist/ à partir de js/i18n.js (aucune dépendance requise)
npm run preview    # build + serveur local sur dist/
npm run images     # ré-optimise les images (sharp, devDependency) — ponctuel
```

`SITE_URL` (variable d'environnement) définit l'URL absolue utilisée pour canonical, hreflang, Open Graph, sitemap et robots.txt. Valeur par défaut : `DEFAULT_SITE_URL` dans `scripts/build.mjs` (actuellement `https://cabinet-dr-sanae-melaim.vercel.app`, à changer quand le domaine définitif sera acheté).

Pas de tests automatisés dans le dépôt : après modification, lancer le build et vérifier les pages dans les 3 langues, en desktop et en mobile.

## Structure

```
js/i18n.js                 SOURCE DE TOUT LE CONTENU : window.CLINIC_CONFIG + window.I18N (fr/en/ar)
                           Lu par le build uniquement (n'est plus envoyé au navigateur).
js/app.js                  Interactions côté navigateur (aucun texte, aucun rendu de contenu)
css/styles.css             Feuille de style unique
src/templates/layout.mjs   <head> SEO, header, footer, document complet
src/templates/pages.mjs    Contenu des 5 pages + table PAGES (slug, title, description)
src/templates/helpers.mjs  esc(), icônes SVG, lien WhatsApp
scripts/build.mjs          Build : pages, JSON-LD, sitemap.xml, robots.txt, copie des fichiers statiques
scripts/optimize-images.mjs  assets/source/*.png → assets/images/ (WebP / PNG optimisés)
assets/images/             Images publiées (logo-emblem.webp, og-image.png, favicon.png, doctor-portrait.svg)
assets/source/             Originaux haute définition (non publiés)
vercel.json                Build, redirections, cache
dist/                      Sortie du build (ignorée par git)
```

### Pages générées

`/{fr,en,ar}/` + `cabinet/`, `specialites/`, `conseils/`, `rendez-vous/` (slugs identiques dans les 3 langues), soit 15 pages `dist/<lang>/<slug>/index.html`. `<html lang dir>` est fixé par langue (`ar` → `dir="rtl"`). Le sélecteur FR/EN/ع est fait de liens vers la même page dans l'autre langue (plus de `localStorage`).

`vercel.json` :
- `/` redirige (307) vers `/ar/` ou `/en/` selon `Accept-Language`, sinon vers `/fr/` ;
- les anciennes URL `/index.html`, `/cabinet.html`… redirigent (301) vers `/fr/…` ;
- `trailingSlash: true`.

## Contenu : `js/i18n.js`

**Toute modification de texte, de coordonnées ou d'horaires se fait ici**, puis `npm run build`.

`window.CLINIC_CONFIG` : téléphone (`phoneDisplay`, `phoneHref`, `phoneE164`), `whatsappNumber` (**seule clé** du numéro WhatsApp, confirmé : 06 55 37 71 26 → `212655377126` ; distinct du numéro d'appel du cabinet `phoneDisplay` 05 35 65 65 65), `whatsappBookingMessage` (libellés du message WhatsApp du formulaire, toujours en français car destiné au secrétariat), `address` structurée pour le JSON-LD (`postalCode` vide tant qu'il n'est pas vérifié), `geo` (vide tant que les coordonnées ne sont pas vérifiées : non publié dans le JSON-LD), URLs de carte, numéros d'urgence. `email` est **à confirmer** : volontairement affiché nulle part.

`window.I18N.fr|en|ar` ont **exactement la même structure de clés** : toute clé ajoutée ou supprimée doit l'être dans les trois langues. Sections : `dir`, `metaTitle`/`metaDesc` (accueil), `topBar.urgencyLink`, `nav`, `pages` (titres `*Title` et meta descriptions `*Desc` par page), `contact` (lignes d'adresse affichées, message WhatsApp d'accueil, libellé `callCta` de la barre mobile), `a11y` (tous les libellés non affichés : lien d'évitement, menu, sélecteur de langue, navigations, logo, filtres, fermeture de la modale, titre de la carte, bouton WhatsApp, barre mobile), `hero`, `practice`, `specialties`, `booking`, `articles`, `faq`, `practical` (`hours` : lundi = index 0), `footer`.

Ne jamais inventer d'information médicale ou de coordonnée : n'utiliser que ce qui figure dans ce fichier.

## Build (`scripts/build.mjs`)

- Charge `js/i18n.js` avec `vm` (le fichier garde son format `window.X = …`).
- Pour chaque langue × page : `PAGES[i].render(ctx)` renvoie `{ main, afterMain?, pageData? }`, assemblé par `renderDocument()`. Tout texte inséré passe par `esc()`.
- SEO par page/langue : `<title>`, meta description, canonical, `hreflang` fr/en/ar + `x-default` (→ fr), Open Graph (`og:image` = `og-image.png`).
- JSON-LD : `Physician` sur toutes les pages (nom, spécialités, adresse, téléphone, langues, horaires) et `FAQPage` sur `conseils`. Les horaires sont lus dans `I18N.fr.practical.hours` : seules les lignes au format `09h00 – 18h00` sont retenues (le dimanche « Urgences Clinique RYAD » est exclu, il ne concerne pas le cabinet). `geo` et `postalCode` ne sont émis que s'ils sont renseignés.
- Génère `sitemap.xml` (avec alternatives de langue), `robots.txt` et un `dist/index.html` de repli (redirection vers `/fr/`, `noindex`).
- Copie `css/`, `js/app.js`, `assets/images/` dans `dist/`.
- Dimensions du logo : constante `LOGO` (à mettre à jour si `npm run images` change sa taille).

## `js/app.js` (navigateur)

Le contenu est déjà dans le HTML ; le script ne fait qu'ajouter du comportement :
- filtres spécialités (`[data-specialty-filter]` → `hidden` sur `.specialty-card[data-category]`) ;
- FAQ : filtres (`[data-faq-filter]`, `.faq-item[data-faq-cat]`) et accordéon à une seule réponse ouverte (la première visible s'ouvre après un changement de filtre) ;
- modale d'article : copie le contenu de `#article-source-<id>` (texte intégral présent mais masqué dans la page, donc indexable) ; Échap, clic sur le fond, retour du focus ;
- jour courant surligné dans `#hours-list` ;
- formulaire de rendez-vous : `?motif=` pré-sélectionne un motif, validation, message de succès, liens WhatsApp. Les textes nécessaires sont fournis par la page dans `<script type="application/json" id="page-data">` ;
- bouton WhatsApp flottant (`#whatsapp-fab`) : classe `is-hidden` tant qu'il recouvrirait le pied de page ou les boutons du formulaire (`FAB_AVOID`) ;
- menu mobile, ombre du header (`is-scrolled`), animations `.reveal` → `.is-revealed`, année du footer.

Aucun backend : le formulaire ne transmet rien, il prépare un message WhatsApp.

## CSS (`css/styles.css`)

Sections commentées : tokens (`:root`), base, boutons, sélecteur de langue, header, typographie, page hero, hero, practice, filtres & spécialités, booking, articles, FAQ, infos pratiques & urgences, footer, modale, reveal, responsive (1024 / 900 / 720 px).
- Utiliser les variables existantes (`--sage-*`, `--terra-*`, `--bg-*`, `--ink-*`, `--radius-*`, `--shadow-*`, `--font-*`).
- Nommage BEM (`block__element--modifier`), états `is-*`.
- RTL via `html[dir="rtl"]` et propriétés logiques. Les numéros de téléphone utilisent la classe `.ltr-number` pour rester lisibles de gauche à droite en arabe.
- Les en-têtes `#site-chrome-header` / `#site-chrome-footer` sont conservés autour du header et du footer (le header est `position: sticky`).
- Contacts rapides (`quickContacts()` dans `layout.mjs`, section « QUICK CONTACTS » du CSS) : bouton WhatsApp rond `#25D366` sur toutes les pages (en bas à droite, à gauche en arabe via `inset-inline-end`) et, sous 720 px, barre fixe « Appeler / Prendre rendez-vous » ; le bouton rond reste au-dessus de la barre et le footer reçoit un espace bas équivalent. Zone sûre iPhone : `viewport-fit=cover` + `env(safe-area-inset-*)` (`--safe-bottom`). z-index 110 : sous le header (120) et la modale (200).

## Ajouter une page

1. Ajouter `xxxTitle` et `xxxDesc` dans `pages` pour les 3 langues (`js/i18n.js`).
2. Écrire la fonction de rendu et l'entrée `PAGES` dans `src/templates/pages.mjs`.
3. Ajouter le lien dans `NAV` (`src/templates/layout.mjs`) si besoin.
4. `npm run build` : la page apparaît automatiquement dans le sitemap et les hreflang.

## Points connus / à faire

- E-mail, code postal et coordonnées GPS : à confirmer avant publication dans le JSON-LD. La carte OpenStreetMap (`mapEmbedSrc`) utilise déjà des coordonnées non vérifiées.
- Étape suivante prévue : une page par article (aujourd'hui dans la modale).
