/**
 * Build statique du site : génère dist/{fr,en,ar}/… à partir de js/i18n.js.
 *
 *   npm run build                  → dist/
 *   SITE_URL=https://… npm run build   (sinon DEFAULT_SITE_URL)
 *
 * Aucune dépendance : Node ≥ 18.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

import { renderDocument } from "../src/templates/layout.mjs";
import { PAGES } from "../src/templates/pages.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");

/** URL publique du site (sans / final). À changer quand le domaine définitif sera acheté. */
const DEFAULT_SITE_URL = "https://cabinet-dr-sanae-melaim.vercel.app";
const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

const LANGS = ["fr", "en", "ar"];
const DEFAULT_LANG = "fr";
const OG_LOCALES = { fr: "fr_FR", en: "en_US", ar: "ar_AR" };

/** Images (générées par `npm run images`, voir scripts/optimize-images.mjs). */
const LOGO = { src: "/assets/images/logo-emblem.webp", width: 138, height: 176 };
const OG_IMAGE_PATH = "/assets/images/og-image.png";

/* -------------------------------------------------------------------------- */
/* Chargement du contenu                                                      */
/* -------------------------------------------------------------------------- */
function loadContent() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(ROOT, "js/i18n.js"), "utf8"), sandbox, { filename: "js/i18n.js" });
  const { CLINIC_CONFIG: config, I18N: i18n } = sandbox.window;
  if (!config || !i18n) throw new Error("js/i18n.js doit définir window.CLINIC_CONFIG et window.I18N");
  for (const lang of LANGS) {
    if (!i18n[lang]) throw new Error(`Langue manquante dans js/i18n.js : ${lang}`);
  }
  return { config, i18n };
}

function pngSize(file) {
  const buf = readFileSync(file);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const pathFor = (lang, slug) => `/${lang}/${slug}`;
const urlFor = (lang, slug) => `${SITE_URL}${pathFor(lang, slug)}`;
const stripBidi = (s) => String(s).replace(/[⁦-⁩‎‏]/g, "");

/* -------------------------------------------------------------------------- */
/* Données structurées (JSON-LD)                                              */
/* -------------------------------------------------------------------------- */
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/**
 * Horaires lus dans I18N.fr.practical.hours (lundi = index 0).
 * Seules les lignes au format « 09h00 – 18h00 » sont retenues : la ligne du
 * dimanche (urgences à la Clinique RYAD) ne concerne pas le cabinet.
 */
function openingHours(i18n) {
  const groups = new Map();
  i18n.fr.practical.hours.forEach((row, idx) => {
    const m = row.time.match(/(\d{1,2})h(\d{2})\s*[–-]\s*(\d{1,2})h(\d{2})/);
    if (!m) return;
    const opens = `${m[1].padStart(2, "0")}:${m[2]}`;
    const closes = `${m[3].padStart(2, "0")}:${m[4]}`;
    const key = `${opens}-${closes}`;
    if (!groups.has(key)) groups.set(key, { opens, closes, days: [] });
    groups.get(key).days.push(DAYS[idx]);
  });
  return [...groups.values()].map((g) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: g.days,
    opens: g.opens,
    closes: g.closes
  }));
}

function physicianJsonLd({ config, i18n, dict, lang, ogImageUrl }) {
  const address = {
    "@type": "PostalAddress",
    streetAddress: config.address.streetAddress,
    addressLocality: config.address.addressLocality,
    addressCountry: config.address.addressCountry
  };
  if (config.address.postalCode) address.postalCode = config.address.postalCode;

  const data = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE_URL}/#cabinet`,
    name: stripBidi(dict.nav.brandName),
    description: stripBidi(dict.pages.homeDesc),
    url: urlFor(lang, ""),
    image: ogImageUrl,
    logo: ogImageUrl,
    telephone: config.phoneE164,
    medicalSpecialty: ["https://schema.org/Gynecologic", "https://schema.org/Obstetric"],
    // Langues de consultation : practice.languagesList (العربية · Français · English)
    availableLanguage: ["ar", "fr", "en"],
    address,
    hasMap: config.googleMapsUrl,
    openingHoursSpecification: openingHours(i18n)
  };

  // Coordonnées GPS publiées seulement une fois renseignées (et vérifiées) dans la config.
  const { latitude, longitude } = config.geo || {};
  if (latitude !== "" && longitude !== "" && latitude != null && longitude != null) {
    data.geo = { "@type": "GeoCoordinates", latitude: Number(latitude), longitude: Number(longitude) };
  }
  return data;
}

function faqJsonLd(dict, lang) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: stripBidi(item.q),
      acceptedAnswer: { "@type": "Answer", text: stripBidi(item.a) }
    }))
  };
}

/* -------------------------------------------------------------------------- */
/* Génération                                                                 */
/* -------------------------------------------------------------------------- */
function write(relPath, content) {
  const file = join(DIST, relPath);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function build() {
  const { config, i18n } = loadContent();
  const ogSize = pngSize(join(ROOT, OG_IMAGE_PATH));
  const ogImage = { url: `${SITE_URL}${OG_IMAGE_PATH}`, ...ogSize };
  const year = new Date().getFullYear();

  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });

  // Fichiers statiques (js/i18n.js n'est pas publié : il ne sert qu'au build).
  cpSync(join(ROOT, "css"), join(DIST, "css"), { recursive: true });
  cpSync(join(ROOT, "assets/images"), join(DIST, "assets/images"), { recursive: true });
  mkdirSync(join(DIST, "js"), { recursive: true });
  cpSync(join(ROOT, "js/app.js"), join(DIST, "js/app.js"));

  let count = 0;
  for (const lang of LANGS) {
    const dict = i18n[lang];
    for (const page of PAGES) {
      const alternates = Object.fromEntries(
        LANGS.map((l) => [l, { path: pathFor(l, page.slug), url: urlFor(l, page.slug) }])
      );
      const jsonLd = [physicianJsonLd({ config, i18n, dict, lang, ogImageUrl: ogImage.url })];
      if (page.id === "conseils") jsonLd.push(faqJsonLd(dict, lang));

      const ctx = {
        lang,
        langs: LANGS,
        defaultLang: DEFAULT_LANG,
        ogLocales: OG_LOCALES,
        dict,
        i18n,
        config,
        page,
        logo: LOGO,
        year,
        alternates,
        href: (slug) => pathFor(lang, slug),
        seo: {
          title: page.titleOf(dict),
          description: page.descOf(dict),
          url: urlFor(lang, page.slug),
          image: ogImage,
          jsonLd
        }
      };

      write(join(lang, page.slug, "index.html"), renderDocument(ctx, page.render(ctx)));
      count++;
    }
  }

  // Page racine : Vercel redirige « / » selon la langue du navigateur (vercel.json).
  // Ce fichier ne sert qu'en local ou si la redirection n'est pas appliquée.
  write(
    "index.html",
    `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="robots" content="noindex" />
  <title>${config.practiceShortName}</title>
  <link rel="canonical" href="${urlFor(DEFAULT_LANG, "")}" />
  <meta http-equiv="refresh" content="0; url=/${DEFAULT_LANG}/" />
</head>
<body>
  <p><a href="/fr/">Français</a> · <a href="/en/">English</a> · <a href="/ar/">العربية</a></p>
</body>
</html>
`
  );

  // sitemap.xml avec alternatives de langue
  const today = new Date().toISOString().slice(0, 10);
  const urls = PAGES.flatMap((page) =>
    LANGS.map((lang) => {
      const links = LANGS.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${urlFor(l, page.slug)}" />`
      ).join("\n");
      return `  <url>
    <loc>${urlFor(lang, page.slug)}</loc>
    <lastmod>${today}</lastmod>
${links}
    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(DEFAULT_LANG, page.slug)}" />
  </url>`;
    })
  ).join("\n");
  write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
  );

  write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

  console.log(`Build OK : ${count} pages (${LANGS.join(", ")}) → dist/  ·  SITE_URL=${SITE_URL}`);
}

if (!existsSync(join(ROOT, OG_IMAGE_PATH))) {
  console.error(`Image manquante : ${OG_IMAGE_PATH}. Lancer « npm run images ».`);
  process.exit(1);
}
build();
