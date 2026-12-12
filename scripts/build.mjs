/**
 * Build statique du site : génère dist/{fr,en,ar}/… à partir des pages source.
 *
 *   npm run build                         → public/ (à commiter : Vercel le sert tel quel)
 *   SITE_URL=https://… npm run build      (sinon DEFAULT_SITE_URL)
 *
 * Chromium ne fonctionne pas dans l'environnement de build de Vercel : les pages
 * sont donc générées en local puis commitées (voir vercel.json, sans build).
 *
 * Principe : chaque page source (index.html, cabinet.html, acte.html?id=…) est
 * ouverte dans Chromium (Playwright) avec window.__PRERENDER__ = { lang, actId }.
 * js/app.js construit alors la page exactement comme dans le navigateur, mais
 * dans un état neutre (pas d'animations jouées, pas de jour courant surligné,
 * aucun menu ni panneau ouvert, aucun écouteur). Le HTML obtenu est enregistré,
 * puis l'en-tête <head> est complété : title, description, canonical, hreflang,
 * Open Graph et JSON-LD. Dans le navigateur, app.js reprend ensuite la main
 * (comportement dynamique inchangé).
 *
 * Toutes les informations viennent de js/i18n.js : rien n'est inventé ici.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, process.env.OUT_DIR || "public");

/** URL publique du site (sans / final). À changer quand le domaine définitif sera acheté. */
const DEFAULT_SITE_URL = "https://cabinet-dr-sanae-melaim.vercel.app";
const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

const LANGS = ["fr", "en", "ar"];
const DEFAULT_LANG = "fr";
const OG_LOCALES = { fr: "fr_MA", en: "en_US", ar: "ar_MA" };
const OG_IMAGE = { path: "/assets/images/cabinet-bureau.jpg", width: 1024, height: 576 };
const COPY_DIRS = ["assets", "css", "js"];

/* -------------------------------------------------------------------------- */
/* Contenu                                                                    */
/* -------------------------------------------------------------------------- */
function loadContent() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(ROOT, "js/i18n.js"), "utf8"), sandbox, { filename: "js/i18n.js" });
  const { CLINIC_CONFIG: config, I18N: i18n } = sandbox.window;
  if (!config || !i18n) throw new Error("js/i18n.js doit définir window.CLINIC_CONFIG et window.I18N");
  for (const lang of LANGS) if (!i18n[lang]) throw new Error(`Langue manquante dans js/i18n.js : ${lang}`);
  return { config, i18n };
}

const { config, i18n } = loadContent();
const ACTS = i18n.fr.specialties.items.map((a) => a.id);

/** Retire les marques d'isolation bidirectionnelle (utilisées autour des numéros en arabe). */
const clean = (s) => String(s ?? "").replace(/[⁦-⁩‎‏]/g, "").trim();
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/* -------------------------------------------------------------------------- */
/* Pages                                                                      */
/* -------------------------------------------------------------------------- */
function pathFor(lang, page, actId) {
  if (page === "acte") return `/${lang}/actes/${actId}/`;
  const seg = { home: "", cabinet: "cabinet/", conseils: "conseils/", "rendez-vous": "rendez-vous/" }[page];
  return `/${lang}/${seg}`;
}
const urlFor = (lang, page, actId) => SITE_URL + pathFor(lang, page, actId);

const SOURCE_FILES = {
  home: "index.html",
  cabinet: "cabinet.html",
  conseils: "conseils.html",
  "rendez-vous": "rendez-vous.html",
  acte: "acte.html"
};

function pageList() {
  const list = [];
  for (const lang of LANGS) {
    for (const page of ["home", "cabinet", "conseils", "rendez-vous"]) list.push({ lang, page });
    for (const actId of ACTS) list.push({ lang, page: "acte", actId });
  }
  return list;
}

function actOf(lang, actId) {
  return i18n[lang].specialties.items.find((a) => a.id === actId);
}

function metaFor({ lang, page, actId }) {
  const d = i18n[lang];
  switch (page) {
    case "home":
      return { title: d.metaTitle, description: d.metaDesc };
    case "cabinet":
      return { title: d.pages.cabinetTitle, description: d.practice.lead };
    case "conseils":
      return { title: d.pages.conseilsTitle, description: d.articles.subtitle };
    case "rendez-vous":
      return { title: d.pages.rdvTitle, description: d.booking.subtitle };
    case "acte": {
      const act = actOf(lang, actId);
      return { title: d.pages.acteTitle.replace("{act}", act.title), description: act.desc };
    }
  }
  throw new Error(`Page inconnue : ${page}`);
}

/* -------------------------------------------------------------------------- */
/* Données structurées (JSON-LD)                                              */
/* -------------------------------------------------------------------------- */
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Horaires lus dans I18N.fr.practical.hours : seules les plages « 09h00 – 18h00 » sont retenues (le dimanche, fermé, est exclu). */
function openingHours() {
  const groups = new Map();
  i18n.fr.practical.hours.forEach((row, idx) => {
    const m = row.time.match(/^(\d{1,2})h(\d{2})\s*[–-]\s*(\d{1,2})h(\d{2})$/);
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

/** Adresse sans code postal ni coordonnées GPS (non vérifiés). */
function postalAddress() {
  const line2 = config.addressLine2.split(",").map((s) => s.trim());
  const locality = line2.pop(); // « Fès »
  return {
    "@type": "PostalAddress",
    streetAddress: [config.addressLine1, ...line2].join(", "),
    addressLocality: locality,
    addressCountry: "MA"
  };
}

const telOf = (href) => String(href || "").replace(/^tel:/, "");
const PHONE = telOf(config.phoneHref);
const WHATSAPP_TEL = `+${String(config.whatsappNumber).replace(/\D/g, "")}`;
const WHATSAPP_URL = `https://wa.me/${String(config.whatsappNumber).replace(/\D/g, "")}`;
const INSTAGRAM = String(config.instagramUrl).split("?")[0];
const LANG_NAMES = { ar: "Arabic", fr: "French", en: "English" };

function faqForAct(lang, actId) {
  const items = i18n[lang].faq.items;
  const ids = [...(config.actFaq?.[actId] || []), ...(config.practicalFaq || [])];
  const picked = ids.map((id) => items.find((it) => it.id === id)).filter(Boolean);
  return picked.length ? picked : items.slice(0, 3);
}

function structuredData(p) {
  const { lang, page, actId } = p;
  const d = i18n[lang];
  const home = urlFor(lang, "home");
  const clinicId = `${SITE_URL}/#clinic`;
  const physicianId = `${SITE_URL}/#physician`;
  const contactPoints = [
    {
      "@type": "ContactPoint",
      telephone: PHONE,
      contactType: "reservations",
      availableLanguage: ["ar", "fr", "en"]
    },
    {
      "@type": "ContactPoint",
      telephone: WHATSAPP_TEL,
      url: WHATSAPP_URL,
      contactType: "WhatsApp",
      availableLanguage: ["ar", "fr", "en"]
    }
  ];
  const common = {
    medicalSpecialty: ["Gynecologic", "Obstetric"],
    telephone: PHONE,
    address: postalAddress(),
    knowsLanguage: ["ar", "fr", "en"],
    openingHoursSpecification: openingHours(),
    contactPoint: contactPoints,
    hasMap: config.googleMapsUrl,
    image: SITE_URL + OG_IMAGE.path,
    sameAs: [INSTAGRAM]
  };

  const physician = {
    "@type": "Physician",
    "@id": physicianId,
    name: config.doctorName,
    description: clean(d.hero.subtitle),
    url: home,
    memberOf: { "@id": clinicId },
    ...common
  };
  const clinic = {
    "@type": "MedicalClinic",
    "@id": clinicId,
    name: clean(d.reviews?.clinicLabel || config.practiceShortName),
    description: clean(d.metaDesc),
    url: home,
    logo: `${SITE_URL}/assets/images/logo-emblem.png`,
    ...common,
    availableService: d.specialties.items.map((a) => ({
      "@type": "MedicalProcedure",
      name: clean(a.title),
      url: urlFor(lang, "acte", a.id)
    }))
  };

  const crumbs = [{ name: d.actePage.breadcrumbHome, url: home }];
  if (page === "cabinet") crumbs.push({ name: d.nav.practice, url: urlFor(lang, "cabinet") });
  if (page === "conseils") crumbs.push({ name: d.nav.articles, url: urlFor(lang, "conseils") });
  if (page === "rendez-vous") crumbs.push({ name: d.nav.contact, url: urlFor(lang, "rendez-vous") });
  if (page === "acte") {
    crumbs.push({ name: d.actePage.breadcrumbActs, url: `${home}#actes` });
    crumbs.push({ name: actOf(lang, actId).title, url: urlFor(lang, "acte", actId) });
  }
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: clean(c.name),
      item: c.url
    }))
  };

  const graph = [physician, clinic, breadcrumb];

  if (page === "acte") {
    const act = actOf(lang, actId);
    const url = urlFor(lang, "acte", actId);
    graph.push({
      "@type": "MedicalProcedure",
      "@id": `${url}#procedure`,
      name: clean(act.title),
      description: clean(act.desc),
      url,
      image: SITE_URL + OG_IMAGE.path
    });
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: lang,
      mainEntity: faqForAct(lang, actId).map((it) => ({
        "@type": "Question",
        name: clean(it.q),
        acceptedAnswer: { "@type": "Answer", text: clean(it.a) }
      }))
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/* -------------------------------------------------------------------------- */
/* <head> SEO                                                                 */
/* -------------------------------------------------------------------------- */
function headFor(p) {
  const { lang, page, actId } = p;
  const { title, description } = metaFor(p);
  const canonical = urlFor(lang, page, actId);
  const alternates = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l}" href="${esc(urlFor(l, page, actId))}" />`
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${esc(urlFor(DEFAULT_LANG, page, actId))}" />`);
  const ogAlt = LANGS.filter((l) => l !== lang).map(
    (l) => `<meta property="og:locale:alternate" content="${OG_LOCALES[l]}" />`
  );
  const json = JSON.stringify(structuredData(p)).replace(/</g, "\\u003c");

  return [
    `<title>${esc(clean(title))}</title>`,
    `<meta name="description" content="${esc(clean(description))}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    ...alternates,
    `<meta property="og:type" content="${page === "acte" ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${esc(config.practiceShortName)}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[lang]}" />`,
    ...ogAlt,
    `<meta property="og:title" content="${esc(clean(title))}" />`,
    `<meta property="og:description" content="${esc(clean(description))}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:image" content="${SITE_URL}${OG_IMAGE.path}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(clean(title))}" />`,
    `<meta name="twitter:description" content="${esc(clean(description))}" />`,
    `<meta name="twitter:image" content="${SITE_URL}${OG_IMAGE.path}" />`,
    `<script type="application/ld+json">${json}</script>`
  ].join("\n  ");
}

/* -------------------------------------------------------------------------- */
/* Serveur local + capture Chromium                                           */
/* -------------------------------------------------------------------------- */
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function startServer() {
  const server = createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const file = normalize(join(ROOT, urlPath === "/" ? "index.html" : urlPath));
    if (!file.startsWith(ROOT) || !existsSync(file) || statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

async function launchBrowser() {
  const { chromium } = await import("playwright");
  return chromium.launch();
}

async function capture(browser, origin, p) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: true });
  // Polices Google inutiles pour la capture (et indisponibles hors ligne)
  await context.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await page.addInitScript((data) => {
    window.__PRERENDER__ = data;
  }, { lang: p.lang, actId: p.actId || null });

  const src = SOURCE_FILES[p.page] + (p.actId ? `?id=${encodeURIComponent(p.actId)}` : "");
  await page.goto(`${origin}/${src}`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("html[data-prerendered]", { state: "attached", timeout: 15000 });
  if (errors.length) throw new Error(`Erreur JS sur ${src} (${p.lang}) : ${errors.join(" | ")}`);

  const html = await page.evaluate((headHtml) => {
    const root = document.documentElement;
    root.removeAttribute("data-prerendered");
    const head = document.head;
    head
      .querySelectorAll(
        'title, meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], script[type="application/ld+json"], link[rel="canonical"], link[rel="alternate"], base'
      )
      .forEach((el) => el.remove());
    // <base href="/"> : les chemins relatifs (assets/, css/, js/) fonctionnent à toutes les profondeurs
    const charset = head.querySelector("meta[charset]");
    const base = document.createElement("base");
    base.setAttribute("href", "/");
    charset.after(base);
    head.querySelector('meta[name="viewport"]').insertAdjacentHTML("afterend", "\n  " + headHtml);
    return "<!DOCTYPE html>\n" + root.outerHTML + "\n";
  }, headFor(p));

  // Lignes vides laissées dans <head> par les balises retirées
  const tidy = html.replace(/<head>[\s\S]*?<\/head>/, (head) => head.replace(/\n(?:[ \t]*\n)+/g, "\n"));

  await context.close();
  return tidy;
}

/* -------------------------------------------------------------------------- */
/* sitemap.xml, robots.txt, llms.txt                                          */
/* -------------------------------------------------------------------------- */
function sitemap(pages) {
  const seen = new Set();
  const entries = [];
  for (const p of pages) {
    for (const lang of LANGS) {
      const loc = urlFor(lang, p.page, p.actId);
      if (seen.has(loc)) continue;
      seen.add(loc);
      const alts = LANGS.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(urlFor(l, p.page, p.actId))}" />`
      );
      alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(urlFor(DEFAULT_LANG, p.page, p.actId))}" />`);
      entries.push(`  <url>\n    <loc>${esc(loc)}</loc>\n${alts.join("\n")}\n  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
}

function robots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function llms() {
  const fr = i18n.fr;
  const lines = [];
  lines.push(`# ${config.doctorName} — ${fr.hero.titleAccent} (Fès)`);
  lines.push("");
  lines.push(`> ${clean(fr.metaDesc)}`);
  lines.push("");
  lines.push(clean(fr.homeSections.aboutText));
  lines.push("");
  lines.push("## Informations pratiques");
  lines.push("");
  lines.push(`- Adresse : ${config.addressLine1}, ${config.addressLine2}`);
  lines.push(`- Téléphone : ${config.phoneDisplay} (${PHONE})`);
  lines.push(`- WhatsApp : ${config.whatsappDisplay} (${WHATSAPP_URL})`);
  lines.push(`- Itinéraire : ${config.googleMapsUrl}`);
  lines.push(`- Instagram : ${INSTAGRAM}`);
  lines.push(`- ${fr.practical.hoursTitle} :`);
  for (const row of fr.practical.hours) lines.push(`  - ${row.day} : ${row.time}`);
  lines.push(`- ${fr.practice.languagesLabel} ${fr.practice.languagesList}`);
  lines.push(`- Spécialités : ${fr.specialties.items.map((a) => a.title).join(" ; ")}`);
  lines.push("");

  const heading = { fr: "Pages en français", en: "Pages in English", ar: "الصفحات بالعربية" };
  for (const lang of LANGS) {
    const d = i18n[lang];
    lines.push(`## ${heading[lang]}`);
    lines.push("");
    for (const page of ["home", "cabinet", "conseils", "rendez-vous"]) {
      const m = metaFor({ lang, page });
      lines.push(`- [${clean(m.title)}](${urlFor(lang, page)}): ${clean(m.description)}`);
    }
    for (const a of d.specialties.items) {
      lines.push(`- [${clean(a.title)}](${urlFor(lang, "acte", a.id)}): ${clean(a.desc)}`);
    }
    lines.push("");
  }
  lines.push("## Optional");
  lines.push("");
  lines.push(`- [Sitemap](${SITE_URL}/sitemap.xml)`);
  lines.push("");
  return lines.join("\n");
}

/* -------------------------------------------------------------------------- */
/* Build                                                                      */
/* -------------------------------------------------------------------------- */
async function main() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  for (const dir of COPY_DIRS) cpSync(join(ROOT, dir), join(OUT, dir), { recursive: true });

  const pages = pageList();
  const server = await startServer();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await launchBrowser();
  try {
    for (const p of pages) {
      const html = await capture(browser, origin, p);
      const file = join(OUT, pathFor(p.lang, p.page, p.actId), "index.html");
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, html);
    }
  } finally {
    await browser.close();
    server.close();
  }

  writeFileSync(join(OUT, "sitemap.xml"), sitemap(pages));
  writeFileSync(join(OUT, "robots.txt"), robots());
  writeFileSync(join(OUT, "llms.txt"), llms());
  console.log(`✓ ${pages.length} pages générées dans ${OUT.replace(ROOT + "/", "")}/ (${SITE_URL})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
