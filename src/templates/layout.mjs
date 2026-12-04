/**
 * Gabarit commun : <head> (SEO), en-tête, pied de page et document complet.
 * Le balisage reprend à l'identique l'ancien mountSharedLayout() de js/app.js.
 */
import { esc, icons, whatsappUrl } from "./helpers.mjs";

const LANG_LABELS = {
  header: { fr: "FR", en: "EN", ar: "ع" },
  mobile: { fr: "Français", en: "English", ar: "العربية" }
};

const NAV = [
  { id: "home", slug: "", key: "home" },
  { id: "cabinet", slug: "cabinet/", key: "practice" },
  { id: "specialites", slug: "specialites/", key: "specialties" },
  { id: "conseils", slug: "conseils/", key: "articles" }
];

function brandLockup(ctx, variantClass = "") {
  const { dict, logo } = ctx;
  return `
      <span class="brand-lockup ${variantClass}">
        <img
          src="${logo.src}"
          alt=""
          aria-hidden="true"
          class="brand-lockup__emblem"
          width="${logo.width}"
          height="${logo.height}"
        />
        <span class="brand-lockup__text">
          <strong class="brand-lockup__name">${esc(dict.nav.brandName)}</strong>
          <span class="brand-lockup__divider" aria-hidden="true">
            <svg class="brand-lockup__lotus" viewBox="0 0 28 18" fill="none">
              <path d="M14 16C14 16 10 10.5 14 2C18 10.5 14 16 14 16Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M13 15.5C9.5 14.5 5 11.5 3.5 6.5C8 7 11.5 10.5 13 15.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
              <path d="M15 15.5C18.5 14.5 23 11.5 24.5 6.5C20 7 16.5 10.5 15 15.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="brand-lockup__sub">${esc(dict.nav.logoSub)}</span>
        </span>
      </span>`;
}

function langLinks(ctx, variant) {
  return ctx.langs
    .map((lang) => {
      const active = lang === ctx.lang;
      return `<a class="lang-btn${active ? " is-active" : ""}" href="${ctx.alternates[lang].path}" hreflang="${lang}" lang="${lang}"${
        active ? ' aria-current="page"' : ""
      }>${LANG_LABELS[variant][lang]}</a>`;
    })
    .join("\n                  ");
}

function header(ctx) {
  const { dict, page, href } = ctx;
  const current = (id) => (page.id === id ? " is-current" : "");
  return `
  <a class="skip-link" href="#main-content">${esc(dict.a11y.skipLink)}</a>

  <header class="site-header" id="site-header">
    <div class="container header__centered">
      <div class="header__top-row">
        <div class="header__side header__side--start">
          <div class="lang-switcher lang-switcher--header" role="group" aria-label="${esc(dict.a11y.langSwitcher)}">
                  ${langLinks(ctx, "header")}
          </div>
        </div>

        <a href="${href("")}" class="brand brand--centered" aria-label="${esc(`${dict.nav.home} - ${dict.a11y.logoLabel}`)}">
          ${brandLockup(ctx)}
        </a>

        <div class="header__side header__side--end">
          <a href="${href("rendez-vous/")}" class="btn btn--primary btn--sm">${esc(dict.nav.bookCta)}</a>
          <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="${esc(dict.a11y.menuOpen)}">
            <span class="menu-toggle__line"></span>
            <span class="menu-toggle__line"></span>
            <span class="menu-toggle__line"></span>
          </button>
        </div>
      </div>

      <nav class="main-nav main-nav--centered" aria-label="${esc(dict.a11y.mainNav)}">
        ${NAV.map((n) => `<a href="${href(n.slug)}" class="nav-link${current(n.id)}">${esc(dict.nav[n.key])}</a>`).join("\n        ")}
        <a href="${href("rendez-vous/")}#infos" class="nav-link${current("rendez-vous")}">${esc(dict.nav.practical)}</a>
      </nav>
    </div>

    <div class="mobile-menu" id="mobile-menu" hidden>
      <div class="container mobile-menu__inner">
        <nav class="mobile-nav" aria-label="${esc(dict.a11y.mobileNav)}">
          ${NAV.map((n) => `<a href="${href(n.slug)}" class="mobile-nav__link">${esc(dict.nav[n.key])}</a>`).join("\n          ")}
          <a href="${href("rendez-vous/")}#urgences" class="mobile-nav__link">${esc(dict.topBar.urgencyLink)}</a>
        </nav>
        <div class="mobile-menu__footer">
          <a href="${href("rendez-vous/")}" class="btn btn--primary btn--full">${esc(dict.nav.bookCta)}</a>
          <div class="lang-switcher lang-switcher--mobile" role="group" aria-label="${esc(dict.a11y.langSwitcher)}">
                  ${langLinks(ctx, "mobile")}
          </div>
        </div>
      </div>
    </div>
  </header>`;
}

function footer(ctx) {
  const { dict, config, href } = ctx;
  return `
  <footer class="site-footer site-footer--compact">
    <div class="container footer-compact">
      <a href="${href("")}" class="footer-brand__logo-wrap" aria-label="${esc(dict.a11y.logoLabel)}">
        ${brandLockup(ctx, "brand-lockup--footer")}
      </a>

      <div class="footer-compact__info">
        <p class="footer-compact__line">
          <strong>${esc(dict.contact.addressLine1)}</strong> ·
          <span>${esc(dict.contact.addressLine2)}</span> ·
          <a class="ltr-number" href="${esc(config.phoneHref)}">${esc(config.phoneDisplay)}</a> ·
          <a href="${href("rendez-vous/")}#urgences">${esc(dict.topBar.urgencyLink)}</a>
        </p>
        <p class="footer-compact__copy">
          © <span id="current-year">${ctx.year}</span> <span>${esc(dict.nav.brandName)}</span> — <span>${esc(dict.footer.rights)}</span>
        </p>
      </div>
    </div>
  </footer>`;
}

/**
 * Contacts rapides, présents sur toutes les pages :
 * - bouton WhatsApp rond (mobile et ordinateur), message d'accueil de la langue de la page ;
 * - barre fixe « Appeler / Prendre rendez-vous » (mobile uniquement, via CSS).
 */
function quickContacts(ctx) {
  const { dict, config, href } = ctx;
  return `
  <a class="whatsapp-fab" id="whatsapp-fab" href="${esc(whatsappUrl(config.whatsappNumber, dict.contact.whatsappGreeting))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(dict.a11y.whatsappButton)}">
    ${icons.whatsapp}
  </a>

  <div class="mobile-action-bar" role="group" aria-label="${esc(dict.a11y.mobileActions)}">
    <a class="btn btn--outline mobile-action-bar__btn" href="${esc(config.phoneHref)}">
      <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${icons.phonePath}</svg>
      <span>${esc(dict.contact.callCta)}</span>
    </a>
    <a class="btn btn--primary mobile-action-bar__btn" href="${href("rendez-vous/")}">
      ${icons.calendar}
      <span>${esc(dict.nav.bookCta)}</span>
    </a>
  </div>`;
}

function head(ctx) {
  const { seo } = ctx;
  const alternates = ctx.langs
    .map((lang) => `<link rel="alternate" hreflang="${lang}" href="${ctx.alternates[lang].url}" />`)
    .join("\n  ");
  const ogAlternates = ctx.langs
    .filter((lang) => lang !== ctx.lang)
    .map((lang) => `<meta property="og:locale:alternate" content="${ctx.ogLocales[lang]}" />`)
    .join("\n  ");
  const jsonLd = seo.jsonLd
    .map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`)
    .join("\n  ");

  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${esc(seo.title)}</title>
  <meta name="description" content="${esc(seo.description)}" />
  <link rel="canonical" href="${seo.url}" />
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${ctx.alternates[ctx.defaultLang].url}" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${esc(ctx.config.practiceShortName)}" />
  <meta property="og:title" content="${esc(seo.title)}" />
  <meta property="og:description" content="${esc(seo.description)}" />
  <meta property="og:url" content="${seo.url}" />
  <meta property="og:locale" content="${ctx.ogLocales[ctx.lang]}" />
  ${ogAlternates}
  <meta property="og:image" content="${seo.image.url}" />
  <meta property="og:image:width" content="${seo.image.width}" />
  <meta property="og:image:height" content="${seo.image.height}" />
  <meta property="og:image:alt" content="${esc(ctx.config.practiceShortName)}" />
  <meta name="twitter:card" content="summary" />

  <link rel="icon" type="image/png" href="/assets/images/favicon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/css/styles.css" />
  ${jsonLd}
</head>`;
}

/** Document HTML complet d'une page. */
export function renderDocument(ctx, { main, afterMain = "", pageData = null }) {
  const dataScript = pageData
    ? `\n  <script type="application/json" id="page-data">${JSON.stringify(pageData).replace(/</g, "\\u003c")}</script>`
    : "";
  return `<!DOCTYPE html>
<html lang="${ctx.lang}" dir="${ctx.dict.dir}">
${head(ctx)}
<body data-page="${ctx.page.id}">
  <div id="site-chrome-header">${header(ctx)}
  </div>

  <main id="main-content">
${main}
  </main>
${afterMain}
  <div id="site-chrome-footer">${footer(ctx)}
  </div>
${quickContacts(ctx)}
${dataScript}
  <script src="/js/app.js"></script>
</body>
</html>
`;
}
