/**
 * ============================================================================
 * CABINET DR SANAE MELAIM — Application Multi-Pages (Vanilla JS)
 * Gère : En-tête & pied de page partagés, multilingue FR/EN/AR + RTL persistant,
 * spécialités filtrables, formulaire RDV + WhatsApp, lecteur d'articles, FAQ.
 * ============================================================================
 */
(function () {
  "use strict";

  const CONFIG = window.CLINIC_CONFIG;
  const I18N = window.I18N;

  /* --------------------------------------------------------------------------
   * Site statique (build) : chaque langue a ses propres URL (/fr/, /en/, /ar/).
   * - PRERENDER : défini uniquement par scripts/build.mjs pendant la capture
   *   (rendu neutre : pas d'animations, d'écouteurs, de jour courant…).
   * - STATIC_LANG : langue imposée par la page générée (<html data-static-lang>).
   * Ouverts directement (index.html, acte.html?id=…), les fichiers source
   * gardent leur fonctionnement d'origine (langue mémorisée, liens .html).
   * -------------------------------------------------------------------------- */
  const PRERENDER = window.__PRERENDER__ || null;
  if (PRERENDER) {
    document.documentElement.setAttribute("data-static-lang", PRERENDER.lang);
    if (PRERENDER.actId && document.body) document.body.setAttribute("data-act-id", PRERENDER.actId);
  }
  const STATIC_LANG = document.documentElement.getAttribute("data-static-lang");
  const IS_STATIC = Boolean(STATIC_LANG && I18N[STATIC_LANG]);
  const STATIC_PAGE_PATHS = {
    home: "",
    cabinet: "cabinet/",
    conseils: "conseils/",
    "rendez-vous": "rendez-vous/"
  };
  const STATIC_FILE_PAGES = {
    "index.html": "home",
    "cabinet.html": "cabinet",
    "conseils.html": "conseils",
    "rendez-vous.html": "rendez-vous"
  };

  const state = {
    page: document.body?.dataset?.page || "home",
    lang: "fr",
    specialtyFilter: "all",
    faqFilter: "all",
    // Capture statique : toutes les réponses fermées (le navigateur rouvre la première au chargement)
    openFaqIndex: window.__PRERENDER__ ? -1 : 0,
    lastFocusedBeforeModal: null
  };

  /* --------------------------------------------------------------------------
   * Helpers
   * -------------------------------------------------------------------------- */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildWhatsAppUrl(message) {
    const cleanNumber = (CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  }

  function getStoredLang() {
    try {
      const saved = localStorage.getItem("cabinet_lang");
      if (saved && I18N[saved]) return saved;
    } catch (_) {
      // ignore storage errors
    }
    return "fr";
  }

  function getCurrentActId() {
    return document.body?.dataset?.actId || new URLSearchParams(window.location.search).get("id");
  }

  /** Chemin public d'une page du site statique, ex. staticPath("ar", "acte", "colposcopie") → /ar/actes/colposcopie/ */
  function staticPath(lang, page, actId) {
    if (page === "acte") return `/${lang}/actes/${encodeURIComponent(actId || "")}/`;
    return `/${lang}/${STATIC_PAGE_PATHS[page] || ""}`;
  }

  function toStaticHref(href) {
    if (!href) return href;
    if (href.startsWith("#")) {
      // Avec <base href="/">, une ancre seule doit garder le chemin de la page courante
      return staticPath(state.lang, state.page, getCurrentActId()) + href;
    }
    const m = href.match(/^([a-z-]+\.html)(\?[^#]*)?(#.*)?$/);
    if (!m) return href;
    const file = m[1];
    const query = m[2] || "";
    const hash = m[3] || "";
    if (file === "acte.html") {
      const id = new URLSearchParams(query).get("id");
      return id ? staticPath(state.lang, "acte", id) + hash : `/${state.lang}/#actes`;
    }
    if (file === "specialites.html") return `/${state.lang}/#actes`;
    const page = STATIC_FILE_PAGES[file];
    if (!page) return href;
    return staticPath(state.lang, page) + query + hash;
  }

  /** Réécrit les liens internes (index.html, acte.html?id=…) vers les URL du site statique. */
  function localizeLinks(root = document) {
    if (!IS_STATIC) return;
    root.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      const next = toStaticHref(href);
      if (next && next !== href) a.setAttribute("href", next);
    });
  }

  /* --------------------------------------------------------------------------
   * Shared Layout Shell (Sticky 3-Zone Header, Off-Canvas Drawer, Footer, Floating WA)
   * -------------------------------------------------------------------------- */
  function buildDefaultWhatsAppHref(lang) {
    const msg =
      lang === "ar"
        ? "السلام عليكم، أرغب في حجز موعد بعيادة الدكتورة سناء ملايم."
        : lang === "en"
        ? "Hello, I would like to book an appointment with Dr Sanae Melaim."
        : "Bonjour, je souhaite prendre rendez-vous au cabinet du Dr Sanae Melaim.";
    return buildWhatsAppUrl(msg);
  }

  function renderBrandLockup(variantClass = "") {
    return `
      <span class="brand-lockup gyn-brand ${variantClass}">
        <img
          src="assets/images/logo-emblem.png"
          alt=""
          aria-hidden="true"
          class="brand-lockup__emblem"
          width="548"
          height="697"
        />
        <span class="brand-lockup__text">
          <strong class="brand-lockup__name" data-i18n="nav.brandName">Dr Sanae Melaim</strong>
          <span class="brand-lockup__sub" data-i18n="nav.logoSub">GYNÉCOLOGIE - OBSTÉTRIQUE</span>
        </span>
      </span>
    `;
  }

  function renderLangPill(extraClass = "") {
    return `
      <div class="lang-pill ${extraClass}" role="group" aria-label="Langue">
        <span class="lang-pill__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        </span>
        <button type="button" class="lang-btn" data-lang="fr" aria-pressed="false">FR</button>
        <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
        <button type="button" class="lang-btn" data-lang="ar" aria-pressed="false">ع</button>
      </div>
    `;
  }

  function mountSharedLayout() {
    const headerMount = document.getElementById("site-chrome-header");
    if (headerMount) {
      const active = (id) => (state.page === id ? "is-current" : "");
      const actsActive = state.page === "acte" ? "is-current" : "";
      headerMount.innerHTML = `
        <a class="skip-link" href="#main-content">Aller au contenu principal</a>

        <header class="site-header gyn-header" id="site-header">
          <div class="container gyn-header__bar">
            <a href="index.html" class="brand" aria-label="Accueil - Dr Sanae Melaim — Gynécologie - Obstétrique">
              ${renderBrandLockup()}
            </a>

            <nav class="gyn-nav-pill" aria-label="Navigation principale">
              <a href="index.html" class="gyn-nav-link ${active("home")}" data-i18n="nav.home">Accueil</a>
              <a href="cabinet.html" class="gyn-nav-link ${active("cabinet")}" data-i18n="nav.practice">La Gynécologue</a>
              <div class="nav-dropdown" id="nav-acts-dropdown">
                <a href="index.html#actes" class="gyn-nav-link ${actsActive}" data-i18n="nav.specialties">Nos Actes</a>
                <button type="button" class="nav-dropdown__toggle" id="nav-acts-toggle" aria-expanded="false" aria-controls="nav-acts-menu" aria-label="Afficher la liste des actes">
                  <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div class="nav-dropdown__menu" id="nav-acts-menu" role="menu"></div>
              </div>
              <a href="rendez-vous.html" class="gyn-nav-link ${active("rendez-vous")}" data-i18n="nav.contact">Contact</a>
            </nav>

            <div class="gyn-header__actions">
              <a class="gyn-phone-link" data-config-href="phoneHref" href="tel:+212535656565">
                <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span data-config-text="phoneDisplay">05 35 65 65 65</span>
              </a>

              <a href="rendez-vous.html" class="btn btn--nav-outline" data-i18n="nav.bookCta">Consultation sur RDV</a>

              ${renderLangPill("lang-pill--header")}

              <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Ouvrir le menu">
                <span class="menu-toggle__line"></span>
                <span class="menu-toggle__line"></span>
                <span class="menu-toggle__line"></span>
              </button>
            </div>
          </div>
        </header>

        <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop" hidden></div>
        <aside class="mobile-drawer" id="mobile-menu" aria-label="Navigation mobile" hidden>
          <div class="mobile-drawer__head">
            ${renderBrandLockup("brand-lockup--compact")}
            <button type="button" class="mobile-drawer__close" id="mobile-menu-close" aria-label="Fermer le menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>

          <nav class="mobile-drawer__nav">
            <a href="index.html" class="mobile-nav__link ${active("home")}" data-i18n="nav.home">Accueil</a>
            <a href="cabinet.html" class="mobile-nav__link ${active("cabinet")}" data-i18n="nav.practice">La Gynécologue</a>
            <div class="mobile-acts-group">
              <button type="button" class="mobile-nav__link mobile-acts-trigger" id="mobile-acts-toggle" aria-expanded="false" aria-controls="mobile-acts-list">
                <span data-i18n="nav.specialties">Nos Actes</span>
                <span aria-hidden="true">↓</span>
              </button>
              <div class="mobile-acts-list" id="mobile-acts-list" hidden></div>
            </div>
            <a href="conseils.html" class="mobile-nav__link ${active("conseils")}" data-i18n="nav.articles">Conseils &amp; FAQ</a>
            <a href="rendez-vous.html" class="mobile-nav__link ${active("rendez-vous")}" data-i18n="nav.contact">Contact</a>
          </nav>

          <div class="mobile-drawer__foot">
            ${renderLangPill("lang-pill--mobile")}
            <a href="rendez-vous.html" class="btn btn--solid-prune btn--full" data-i18n="nav.bookCta">Consultation sur RDV</a>
          </div>
        </aside>
      `;
    }

    const footerMount = document.getElementById("site-chrome-footer");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer gyn-footer">
          <div class="container">
            <div class="gyn-footer__grid">
              <!-- Colonne 1 : Adresse, horaires & réseaux -->
              <div class="gyn-footer__col">
                <p class="gyn-footer__heading" data-i18n="footer.addressTitle">Adresse</p>
                <p class="gyn-footer__address">
                  <strong data-config-text="addressLine1">Bureau 2, 1er étage, Makatib Manarat Fès</strong><br />
                  <span data-config-text="addressLine2">Avenue Lalla Aïcha, Ville Nouvelle, Fès</span>
                </p>
                <p class="gyn-footer__hours" data-i18n="footer.hoursShort">Lun – Ven : 9h00 – 18h00 · Sam : 9h00 – 13h00</p>

                <div class="gyn-footer__socials">
                  <a class="gyn-social-circle" data-config-href="instagramUrl" href="https://www.instagram.com/sanae.melaim?bqrl=MzU0eWZmOXo4N2xl" target="_blank" rel="noopener noreferrer" aria-label="Instagram @sanae.melaim">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                  </a>
                  <a class="gyn-social-circle" id="footer-wa-icon" href="${escapeHtml(buildDefaultWhatsAppHref(state.lang))}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.44 1.33-2 1.42-.51.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z"/></svg>
                  </a>
                  <a class="gyn-social-circle" data-config-href="googleMapsUrl" href="https://www.google.com/maps/search/?api=1&amp;query=Makatib+Manarat+Fes+Avenue+Lalla+Aicha+Ville+Nouvelle+Fes" target="_blank" rel="noopener noreferrer" aria-label="Google Maps">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </a>
                </div>
              </div>

              <!-- Colonne 2 : Contact & RDV -->
              <div class="gyn-footer__col">
                <p class="gyn-footer__heading" data-i18n="footer.contactTitle">Contact &amp; Urgences</p>
                <div class="gyn-footer__phones">
                  <a class="gyn-footer__phone" data-config-href="phoneHref" href="tel:+212535656565">
                    <span data-config-text="phoneDisplay">05 35 65 65 65</span>
                  </a>
                  <a class="gyn-footer__wa-line" id="footer-wa-text" href="${escapeHtml(buildDefaultWhatsAppHref(state.lang))}" target="_blank" rel="noopener noreferrer">
                    WhatsApp : <span data-config-text="whatsappDisplay">06 55 37 71 26</span>
                  </a>
                </div>
                <a href="rendez-vous.html" class="btn btn--terra-pill" data-i18n="nav.bookCta">Consultation sur RDV</a>
              </div>

              <!-- Colonne 3 : Liens utiles + QR Instagram -->
              <div class="gyn-footer__col gyn-footer__col--links">
                <div>
                  <p class="gyn-footer__heading" data-i18n="footer.linksTitle">Liens Utiles</p>
                  <ul class="gyn-footer__links">
                    <li><a href="index.html" data-i18n="nav.home">Accueil</a></li>
                    <li><a href="cabinet.html" data-i18n="nav.practice">La Gynécologue</a></li>
                    <li><a href="index.html#actes" data-i18n="nav.specialties">Nos Actes</a></li>
                    <li><a href="conseils.html" data-i18n="nav.articles">Conseils &amp; FAQ</a></li>
                    <li><a href="rendez-vous.html" data-i18n="nav.contact">Contact</a></li>
                  </ul>
                </div>

                <a class="footer-qr-bare" data-config-href="instagramUrl" href="https://www.instagram.com/sanae.melaim?bqrl=MzU0eWZmOXo4N2xl" target="_blank" rel="noopener noreferrer" aria-label="Scanner ou ouvrir Instagram @sanae.melaim">
                  <img src="assets/images/qr-instagram.svg" alt="Code QR Instagram @sanae.melaim" class="footer-qr-img" width="112" height="128" />
                </a>
              </div>
            </div>

            <div class="gyn-footer__bottom">
              <p>© <span id="current-year">2026</span> <span data-i18n="nav.brandName">Dr Sanae Melaim</span> — <span data-i18n="nav.brandSub">Gynécologue Obstétricienne · Fès</span>. <span data-i18n="footer.rights">Tous droits réservés.</span></p>
            </div>
          </div>
        </footer>

        <!-- Bouton flottant WhatsApp (présent sur toutes les pages) -->
        <a
          id="floating-wa"
          class="floating-wa"
          href="${escapeHtml(buildDefaultWhatsAppHref(state.lang))}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Écrire sur WhatsApp"
          title="WhatsApp — 06 55 37 71 26"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.44 1.33-2 1.42-.51.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z"/></svg>
        </a>
      `;
    }
  }

  /* --------------------------------------------------------------------------
   * Apply Centralized Config
   * -------------------------------------------------------------------------- */
  function applyClinicConfig() {
    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const key = el.getAttribute("data-config-text");
      if (CONFIG[key]) el.textContent = CONFIG[key];
    });

    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const key = el.getAttribute("data-config-href");
      if (CONFIG[key]) el.setAttribute("href", CONFIG[key]);
    });

    const emailLink = document.getElementById("footer-email-link");
    if (emailLink && CONFIG.email) {
      emailLink.href = `mailto:${CONFIG.email}`;
    }

    const mapIframe = document.getElementById("clinic-map");
    if (mapIframe && CONFIG.mapEmbedSrc) {
      mapIframe.src = CONFIG.mapEmbedSrc;
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
   * Language & Direction Rendering
   * -------------------------------------------------------------------------- */
  function getPageTitle(dict) {
    if (state.page === "cabinet") return dict.pages.cabinetTitle;
    if (state.page === "specialites") return dict.pages.specialtiesTitle;
    if (state.page === "acte") return dict.pages.acteTitle;
    if (state.page === "conseils") return dict.pages.conseilsTitle;
    if (state.page === "rendez-vous") return dict.pages.rdvTitle;
    return dict.metaTitle;
  }

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;

    if (!PRERENDER) {
      try {
        localStorage.setItem("cabinet_lang", lang);
      } catch (_) {
        // ignore
      }
    }

    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir;

    // Site statique : titre et description sont écrits par le build, page par page
    if (!IS_STATIC) {
      document.title = getPageTitle(dict);
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);
    }

    // Sync language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Static text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getByPath(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Translated alt texts
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      const val = getByPath(dict, key);
      if (typeof val === "string") {
        el.setAttribute("alt", val);
      }
    });

    // Placeholders (booking page)
    const nameInput = document.getElementById("patient-name");
    const phoneInput = document.getElementById("patient-phone");
    const emailInput = document.getElementById("patient-email");
    const notesInput = document.getElementById("booking-notes");
    if (nameInput) nameInput.placeholder = dict.booking.placeholderName;
    if (phoneInput) phoneInput.placeholder = dict.booking.placeholderPhone;
    if (emailInput) emailInput.placeholder = dict.booking.placeholderEmail;
    if (notesInput) notesInput.placeholder = dict.booking.placeholderNotes;

    // Direct & floating WhatsApp greeting links
    const waHref = buildDefaultWhatsAppHref(lang);
    const directWa = document.getElementById("direct-whatsapp-link");
    if (directWa) {
      const greeting =
        lang === "ar"
          ? `السلام عليكم، أرغب في حجز موعد بعيادة الدكتورة سناء ملايم (مكاتب منارة فاس، المدينة الجديدة).`
          : lang === "en"
          ? `Hello, I would like to schedule an appointment at Dr Sanae Melaim's practice (Makatib Manarat Fès, Ville Nouvelle).`
          : `Bonjour, je souhaite prendre rendez-vous au cabinet du Dr Sanae Melaim (Makatib Manarat Fès, Ville Nouvelle).`;
      directWa.href = buildWhatsAppUrl(greeting);
    }
    const floatingWa = document.getElementById("floating-wa");
    if (floatingWa) {
      floatingWa.href = waHref;
      floatingWa.setAttribute("aria-label", dict.footer?.whatsappTooltip || "WhatsApp");
    }
    const footerWaIcon = document.getElementById("footer-wa-icon");
    if (footerWaIcon) footerWaIcon.href = waHref;
    const footerWaText = document.getElementById("footer-wa-text");
    if (footerWaText) footerWaText.href = waHref;

    // Localize address lines across FR / EN / AR
    document.querySelectorAll('[data-config-text="addressLine1"]').forEach((el) => {
      el.textContent =
        lang === "ar"
          ? "مكتب 2، الطابق الأول، مكاتب منارة فاس"
          : lang === "en"
          ? "Office 2, 1st Floor, Makatib Manarat Fès"
          : CONFIG.addressLine1;
    });
    document.querySelectorAll('[data-config-text="addressLine2"]').forEach((el) => {
      el.textContent =
        lang === "ar"
          ? "شارع للا عائشة، المدينة الجديدة، فاس"
          : CONFIG.addressLine2;
    });

    // Dynamic page sections (each renders only if its mount exists on the current page)
    renderNavActsMenu(dict);
    renderHomeGallery();
    renderHomeActsGrid(dict);
    renderHomeReviews(dict);
    renderHomeFaq(dict);
    renderDoctorCvCard(dict);
    renderHomeSpecialtiesPreview(dict);
    renderPractice(dict);
    renderDoctorPage(dict);
    renderSpecialtyFilters(dict);
    renderSpecialties(dict);
    renderActeDetail(dict);
    renderBookingOptions(dict);
    syncPatientTypeForm();
    renderArticles(dict);
    renderFaqFilters(dict);
    renderFaqList(dict);
    renderPracticalInfo(dict);
    localizeLinks();
  }

  /* --------------------------------------------------------------------------
   * Home Page: 3D Coverflow / Stacked Portrait Cards Gallery (index.html)
   * Circular 3D perspective stack with smooth glide, click-to-focus & swipe
   * -------------------------------------------------------------------------- */
  let galleryIndex = 1;
  let galleryTimer = null;
  let galleryEventsBound = false;

  function getGalleryCaption(slide) {
    if (state.lang === "ar") return slide.captionAr || slide.captionFr;
    if (state.lang === "en") return slide.captionEn || slide.captionFr;
    return slide.captionFr;
  }

  function formatSlideNumber(num, total) {
    return `${String(num + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }

  function getCircularOffset(idx, activeIdx, total) {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  function updateGalleryTransform(dragOffsetPx = 0) {
    const root = document.getElementById("cabinet-gallery");
    if (!root) return;
    const stage = root.querySelector(".coverflow-stage");
    const cards = Array.from(root.querySelectorAll(".gallery-card"));
    if (!stage || cards.length === 0) return;

    const total = cards.length;
    const isRtl = document.documentElement.dir === "rtl";
    const dir = isRtl ? -1 : 1;
    const isMobile = window.innerWidth <= 720;
    const isTablet = window.innerWidth <= 900 && !isMobile;

    const step1X = isMobile ? 112 : isTablet ? 165 : 218;
    const step2X = isMobile ? 185 : isTablet ? 285 : 378;
    const dragShift = Math.max(-120, Math.min(120, dragOffsetPx * 0.45));

    cards.forEach((card, idx) => {
      const rawOffset = getCircularOffset(idx, galleryIndex, total);
      const offset = rawOffset * dir;
      const abs = Math.abs(rawOffset);

      let tx = 0;
      let ty = 0;
      let tz = 0;
      let ry = 0;
      let scale = 1;
      let opacity = 1;
      let zIndex = 10;
      let brightness = 1;
      let pointer = "auto";

      if (abs === 0) {
        tx = dragShift;
        ry = -dragShift * 0.08;
        scale = 1;
        zIndex = 12;
        opacity = 1;
        brightness = 1;
      } else if (abs === 1) {
        const sign = offset > 0 ? 1 : -1;
        tx = sign * step1X + dragShift * 0.7;
        ty = 10;
        tz = -110;
        ry = -sign * 28;
        scale = 0.87;
        zIndex = 8;
        opacity = isMobile ? 0.65 : 0.86;
        brightness = 0.88;
      } else if (abs === 2) {
        const sign = offset > 0 ? 1 : -1;
        tx = sign * step2X + dragShift * 0.45;
        ty = 20;
        tz = -220;
        ry = -sign * 42;
        scale = 0.73;
        zIndex = 4;
        opacity = isMobile ? 0 : 0.52;
        brightness = 0.76;
        pointer = isMobile ? "none" : "auto";
      } else {
        const sign = offset >= 0 ? 1 : -1;
        tx = sign * (step2X + 90);
        ty = 26;
        tz = -320;
        ry = -sign * 50;
        scale = 0.6;
        zIndex = 1;
        opacity = 0;
        brightness = 0.7;
        pointer = "none";
      }

      card.classList.toggle("is-active", abs === 0);
      card.style.zIndex = String(zIndex);
      card.style.opacity = String(opacity);
      card.style.pointerEvents = pointer;
      card.style.filter = `brightness(${brightness}) saturate(${abs === 0 ? 1 : 0.88})`;
      card.style.transform = `translate3d(calc(-50% + ${tx}px), calc(-50% + ${ty}px), ${tz}px) rotateY(${ry}deg) scale(${scale})`;
    });
  }

  function renderHomeGallery() {
    const root = document.getElementById("cabinet-gallery");
    if (!root || !Array.isArray(CONFIG.gallery) || CONFIG.gallery.length === 0) return;

    const slides = CONFIG.gallery;
    galleryIndex = ((galleryIndex % slides.length) + slides.length) % slides.length;
    const prevSymbol = document.documentElement.dir === "rtl" ? "›" : "‹";
    const nextSymbol = document.documentElement.dir === "rtl" ? "‹" : "›";

    root.innerHTML = `
      <div class="coverflow-stage" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Galerie photos du cabinet">
        ${slides
          .map(
            (slide, idx) => `
          <figure class="gallery-card ${idx === galleryIndex ? "is-active" : ""}" data-gallery-goto="${idx}">
            <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(getGalleryCaption(slide))}" class="gallery-card__img" style="object-position:${escapeHtml(slide.position || "center")}" draggable="false" loading="${idx === galleryIndex ? "eager" : "lazy"}" decoding="async" />
          </figure>`
          )
          .join("")}
      </div>
      ${
        slides.length > 1
          ? `
        <div class="gallery-controls">
          <button type="button" class="gallery-nav" data-gallery-dir="-1" aria-label="Photo précédente">${prevSymbol}</button>
          <div class="gallery-dots" role="tablist" aria-label="Photos du cabinet">
            ${slides
              .map(
                (_, idx) => `
              <button type="button" class="gallery-dot ${idx === galleryIndex ? "is-active" : ""}" data-gallery-goto="${idx}" aria-label="Photo ${idx + 1}" aria-selected="${idx === galleryIndex}">
                <span class="gallery-dot__fill"></span>
              </button>`
              )
              .join("")}
          </div>
          <button type="button" class="gallery-nav" data-gallery-dir="1" aria-label="Photo suivante">${nextSymbol}</button>
        </div>`
          : ""
      }
    `;

    if (!PRERENDER) requestAnimationFrame(() => updateGalleryTransform(0));
  }

  function goToGallerySlide(nextIdx) {
    const slides = CONFIG.gallery || [];
    if (slides.length <= 1) return;
    galleryIndex = ((nextIdx % slides.length) + slides.length) % slides.length;
    const root = document.getElementById("cabinet-gallery");
    if (!root) return;

    root.querySelectorAll(".gallery-dot").forEach((dot, i) => {
      const active = i === galleryIndex;
      dot.classList.remove("is-active");
      if (active) {
        void dot.offsetWidth;
        dot.classList.add("is-active");
      }
      dot.setAttribute("aria-selected", String(active));
    });

    updateGalleryTransform(0);
    resetGalleryAutoplay();
  }

  function stopGalleryAutoplay() {
    if (galleryTimer) {
      clearInterval(galleryTimer);
      galleryTimer = null;
    }
  }

  function resetGalleryAutoplay() {
    const root = document.getElementById("cabinet-gallery");
    if (!root || !CONFIG.gallery || CONFIG.gallery.length <= 1) return;
    stopGalleryAutoplay();
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!root.classList.contains("is-paused")) {
      galleryTimer = setInterval(() => goToGallerySlide(galleryIndex + 1), 5400);
    }
  }

  function startGalleryAutoplay() {
    const root = document.getElementById("cabinet-gallery");
    if (!root || !CONFIG.gallery || CONFIG.gallery.length <= 1 || galleryEventsBound) return;
    galleryEventsBound = true;

    root.addEventListener("mouseenter", () => {
      root.classList.add("is-paused");
      stopGalleryAutoplay();
    });
    root.addEventListener("mouseleave", () => {
      root.classList.remove("is-paused");
      resetGalleryAutoplay();
    });
    root.addEventListener("focusin", () => {
      root.classList.add("is-paused");
      stopGalleryAutoplay();
    });
    root.addEventListener("focusout", () => {
      root.classList.remove("is-paused");
      resetGalleryAutoplay();
    });
    root.addEventListener("keydown", (e) => {
      const isRtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToGallerySlide(galleryIndex + (isRtl ? -1 : 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToGallerySlide(galleryIndex + (isRtl ? 1 : -1));
      }
    });

    // Smooth touch & pointer 3D swipe
    let startX = 0;
    let deltaX = 0;
    let dragging = false;

    const getStage = () => root.querySelector(".coverflow-stage");

    root.addEventListener("pointerdown", (e) => {
      const stage = getStage();
      if (!stage || !stage.contains(e.target)) return;
      dragging = true;
      startX = e.clientX;
      deltaX = 0;
      stage.classList.add("is-dragging");
      root.classList.add("is-paused");
      stopGalleryAutoplay();
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      deltaX = e.clientX - startX;
      updateGalleryTransform(deltaX);
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      const stage = getStage();
      stage?.classList.remove("is-dragging");
      root.classList.remove("is-paused");
      const dirFactor = document.documentElement.dir === "rtl" ? -1 : 1;
      if (Math.abs(deltaX) > 45) {
        goToGallerySlide(galleryIndex + (deltaX * dirFactor < 0 ? 1 : -1));
      } else {
        updateGalleryTransform(0);
        resetGalleryAutoplay();
      }
      deltaX = 0;
    };

    // Hover-to-advance: moving the mouse cursor over any side photo immediately glides it to center
    let lastHoverMoveAt = 0;

    root.addEventListener("mouseover", (e) => {
      if (dragging) return;
      const card = e.target.closest(".gallery-card");
      if (!card) return;
      const targetIdx = Number(card.getAttribute("data-gallery-goto"));
      if (Number.isNaN(targetIdx) || targetIdx === galleryIndex) return;

      const now = Date.now();
      if (now - lastHoverMoveAt < 380) return;

      lastHoverMoveAt = now;
      goToGallerySlide(targetIdx);
    });

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("resize", () => updateGalleryTransform(0), { passive: true });

    resetGalleryAutoplay();
  }

  /* --------------------------------------------------------------------------
   * Navigation Acts Dropdown, Home 4x2 Grid, Home FAQ, Doctor & Acte Pages
   * -------------------------------------------------------------------------- */
  const ACT_ICON_SVGS = {
    "echographie-obs":
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="10" width="34" height="24" rx="4"/><path d="M13 24c3-5 7-7 11-7s8 2 11 7"/><circle cx="24" cy="24" r="3.5"/><path d="M18 39h12M24 34v5"/></svg>',
    "fertilite-amp":
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 40s-13-8.4-13-18a8 8 0 0 1 13-6.2A8 8 0 0 1 37 22c0 9.6-13 18-13 18z"/><circle cx="24" cy="23" r="3.5"/></svg>',
    colposcopie:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="22" cy="21" r="10"/><path d="m29.5 28.5 9.5 9.5"/><path d="M18 21h8M22 17v8"/></svg>',
    grossesse:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="23" cy="11" r="4"/><path d="M21 17c-4 2-6 7-5 13 1 5 4 9 9 11"/><path d="M25 17c5 3 8 8 8 14 0 5-3 9-8 10"/><circle cx="25" cy="29" r="3.5"/></svg>',
    "suivi-gyneco":
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 10v10a10 10 0 0 0 20 0V10"/><path d="M24 30v7a5 5 0 0 0 10 0v-4"/><circle cx="34" cy="30" r="3"/></svg>',
    contraception:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 8v32"/><path d="M12 16c4-3 8-4 12-4s8 1 12 4"/><circle cx="24" cy="40" r="2.5"/></svg>',
    endometriose:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 18c4-5 8-6 12-3 4-3 8-2 12 3"/><path d="M24 15v21"/><path d="M18 25c0 5 3 9 6 11 3-2 6-6 6-11"/><circle cx="11" cy="21" r="3"/><circle cx="37" cy="21" r="3"/></svg>',
    menopause:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="7"/><path d="M24 8v5M24 35v5M8 24h5M35 24h5M13 13l3.5 3.5M31.5 31.5 35 35M35 13l-3.5 3.5M16.5 31.5 13 35"/></svg>'
  };

  function getActIconSvg(id) {
    return ACT_ICON_SVGS[id] || ACT_ICON_SVGS["suivi-gyneco"];
  }

  function renderNavActsMenu(dict) {
    const items = dict.specialties?.items || [];
    const currentId = getCurrentActId();

    const desktopMenu = document.getElementById("nav-acts-menu");
    if (desktopMenu) {
      desktopMenu.innerHTML = items
        .map(
          (item) => `
          <a href="acte.html?id=${encodeURIComponent(item.id)}" role="menuitem" class="nav-dropdown__item ${state.page === "acte" && currentId === item.id ? "is-current" : ""}">
            ${escapeHtml(item.title)}
          </a>`
        )
        .join("");
    }

    const mobileList = document.getElementById("mobile-acts-list");
    if (mobileList) {
      mobileList.innerHTML = items
        .map(
          (item) => `
          <a href="acte.html?id=${encodeURIComponent(item.id)}" class="mobile-acts-link ${state.page === "acte" && currentId === item.id ? "is-current" : ""}">
            ${escapeHtml(item.title)}
          </a>`
        )
        .join("");
    }
  }

  function renderHomeActsGrid(dict) {
    const grid = document.getElementById("home-acts-grid");
    if (!grid || !dict.specialties?.items) return;

    grid.innerHTML = dict.specialties.items
      .map(
        (item) => `
        <a href="acte.html?id=${encodeURIComponent(item.id)}" class="gyn-act-card">
          <span class="gyn-act-card__icon">${getActIconSvg(item.id)}</span>
          <h3 class="gyn-act-card__title">${escapeHtml(item.title)}</h3>
        </a>`
      )
      .join("");
  }

  function renderHomeReviews(dict) {
    const mount = document.getElementById("home-reviews-mount");
    // Section affichée uniquement si reviewsEnabled vaut true ET que de vrais avis existent
    const enabled = CONFIG.reviewsEnabled === true && Boolean(dict.reviews?.items?.length);
    const section = document.getElementById("avis");
    if (section) section.hidden = !enabled;
    if (!mount) return;
    if (!enabled) {
      mount.innerHTML = "";
      return;
    }

    const rev = dict.reviews;
    const isRtl = dict.dir === "rtl";
    const prevSymbol = isRtl ? "›" : "‹";
    const nextSymbol = isRtl ? "‹" : "›";
    const reviewHref = CONFIG.googleReviewsUrl || CONFIG.googleMapsUrl;
    const fiveStars = Array.from({ length: 5 }, () =>
      '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.28-3.957Z"/></svg>'
    ).join("");

    mount.innerHTML = `
      <div class="gyn-reviews-summary">
        <div class="gyn-reviews-thumb">
          <img src="assets/images/logo-emblem.png" alt="${escapeHtml(rev.clinicLabel)}" width="548" height="697" />
        </div>
        <h3 class="gyn-reviews-clinic">${escapeHtml(rev.clinicLabel)}</h3>
        <div class="gyn-review-stars" aria-label="5 / 5">${fiveStars}</div>
        <p class="gyn-reviews-note">${escapeHtml(rev.summaryNote)}</p>
        <a href="${escapeHtml(reviewHref)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm gyn-reviews-write">
          ${escapeHtml(rev.writeCta)}
        </a>
      </div>

      <div class="gyn-reviews-slider">
        <button type="button" class="gyn-reviews-nav gyn-reviews-nav--prev" data-reviews-dir="-1" aria-label="${escapeHtml(rev.prevLabel)}">${prevSymbol}</button>

        <div class="gyn-reviews-track" id="gyn-reviews-track">
          ${rev.items
            .map(
              (item) => `
            <article class="gyn-review-card">
              <div class="gyn-review-card__head">
                <span class="gyn-review-avatar" aria-hidden="true">${escapeHtml(item.initials)}</span>
                <div class="gyn-review-meta">
                  <strong class="gyn-review-author">${escapeHtml(item.author)}</strong>
                  <span class="gyn-review-context">${escapeHtml(item.context)}</span>
                </div>
              </div>
              <div class="gyn-review-stars gyn-review-stars--sm" aria-label="5 / 5">${fiveStars}</div>
              <p class="gyn-review-text">${escapeHtml(item.text)}</p>
            </article>`
            )
            .join("")}
        </div>

        <button type="button" class="gyn-reviews-nav gyn-reviews-nav--next" data-reviews-dir="1" aria-label="${escapeHtml(rev.nextLabel)}">${nextSymbol}</button>
      </div>
    `;
  }

  function renderHomeFaq(dict) {
    const list = document.getElementById("home-faq-list");
    if (!list || !dict.faq?.items) return;

    const items = dict.faq.items.slice(0, 6);
    list.innerHTML = items
      .map((item, idx) => {
        const isOpen = idx === state.openFaqIndex;
        return `
        <div class="gyn-faq-item ${isOpen ? "is-open" : ""}">
          <button
            type="button"
            class="gyn-faq-trigger"
            aria-expanded="${isOpen}"
            aria-controls="home-faq-panel-${idx}"
            data-faq-index="${idx}"
          >
            <span class="gyn-faq-symbol" aria-hidden="true">${isOpen ? "−" : "+"}</span>
            <span class="gyn-faq-question">${escapeHtml(item.q)}</span>
          </button>
          <div class="gyn-faq-panel" id="home-faq-panel-${idx}" ${isOpen ? "" : "hidden"}>
            <p>${escapeHtml(item.a)}</p>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderDoctorPage(dict) {
    const dipCol = document.getElementById("parcours-diplomas");
    const expCol = document.getElementById("parcours-experience");
    if (!dipCol && !expCol) return;

    const docMember = dict.practice?.team?.[0];
    const cabMember = dict.practice?.team?.[1];

    if (dipCol && docMember) {
      dipCol.innerHTML = `
        <h2 class="parcours-col__title">${escapeHtml(dict.practice.diplomasTitle)}</h2>
        <p class="parcours-col__bio">${escapeHtml(docMember.bio)}</p>
        <ul class="parcours-col__list">
          ${docMember.credentials.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
        </ul>
      `;
    }

    if (expCol && cabMember) {
      expCol.innerHTML = `
        <h2 class="parcours-col__title">${escapeHtml(dict.practice.experienceTitle)}</h2>
        <p class="parcours-col__bio">${escapeHtml(cabMember.bio)}</p>
        <ul class="parcours-col__list">
          ${cabMember.credentials.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
        </ul>
      `;
    }
  }

  /** Questions de la FAQ liées à un acte (CONFIG.actFaq), suivies des questions pratiques. */
  function getActFaq(dict, actId) {
    const items = dict.faq?.items || [];
    const ids = [...((CONFIG.actFaq || {})[actId] || []), ...(CONFIG.practicalFaq || [])];
    const picked = ids.map((id) => items.find((it) => it.id === id)).filter(Boolean);
    return picked.length ? picked : items.slice(0, 3);
  }

  function splitSentences(text) {
    return String(text || "").split(/(?<=[.!?؟])\s+/).filter(Boolean);
  }

  /**
   * Réponse courte en tête de page d'acte, composée uniquement de textes existants :
   * description de l'acte, durée (phrase reprise de la FAQ si elle existe), examens réalisés.
   */
  function getActShortAnswer(dict, act) {
    const parts = [act.desc];
    const dur = (CONFIG.actDuration || {})[act.id];
    if (dur) {
      const faqItem = (dict.faq?.items || []).find((it) => it.id === dur.faq);
      const sentence = faqItem ? splitSentences(faqItem.a)[dur.sentence] : "";
      if (sentence) parts.push(sentence);
    }
    const heading = dict.actePage?.pointsHeading;
    if (heading && act.points?.length) {
      const isAr = dict.dir === "rtl";
      const colon = state.lang === "fr" ? " : " : ": ";
      const sep = isAr ? "؛ " : state.lang === "fr" ? " ; " : "; ";
      parts.push(`${heading}${colon}${act.points.join(sep)}.`);
    }
    return parts.join(" ");
  }

  function renderActeDetail(dict) {
    const mount = document.getElementById("acte-detail-mount");
    if (!mount || !dict.specialties?.items?.length) return;

    const items = dict.specialties.items;
    const requestedId = getCurrentActId();
    const act = items.find((i) => i.id === requestedId) || items[0];
    const ap = dict.actePage;
    const otherActs = items.filter((i) => i.id !== act.id);
    const arrow = dict.dir === "rtl" ? "←" : "→";

    if (dict.pages?.acteTitle && !IS_STATIC) {
      document.title = dict.pages.acteTitle.replace("{act}", act.title);
    }

    const relatedFaq = getActFaq(dict, act.id);
    const shortAnswer = getActShortAnswer(dict, act);

    mount.innerHTML = `
      <nav class="acte-breadcrumb" aria-label="Fil d'Ariane">
        <a href="index.html">${escapeHtml(ap.breadcrumbHome)}</a>
        <span aria-hidden="true">/</span>
        <a href="index.html#actes">${escapeHtml(ap.breadcrumbActs)}</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(act.title)}</span>
      </nav>

      <header class="acte-header">
        <span class="specialty-tag">${escapeHtml(act.categoryLabel)} · ${escapeHtml(act.duration)}</span>
        <h1 class="acte-title">${escapeHtml(act.title)}</h1>
        <p class="acte-lead" id="acte-reponse-courte">${escapeHtml(shortAnswer)}</p>
      </header>

      <section class="acte-block">
        <h2>${escapeHtml(ap.whatHeading)}</h2>
        <p>${escapeHtml(act.desc)}</p>
      </section>

      <section class="acte-block">
        <h2>${escapeHtml(ap.pointsHeading)}</h2>
        <ul class="acte-points">
          ${act.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </section>

      <section class="acte-block">
        <h2>${escapeHtml(ap.stepsHeading)}</h2>
        <ol class="acte-steps">
          ${ap.steps
            .map(
              (st) => `
              <li>
                <strong>${escapeHtml(st.title)}</strong>
                <p>${escapeHtml(st.text)}</p>
              </li>`
            )
            .join("")}
        </ol>
      </section>

      <section class="acte-block">
        <h2>${escapeHtml(ap.faqHeading)}</h2>
        <div class="gyn-faq-list">
          ${relatedFaq
            .map((item, idx) => {
              const isOpen = idx === state.openFaqIndex;
              return `
              <div class="gyn-faq-item ${isOpen ? "is-open" : ""}">
                <button type="button" class="gyn-faq-trigger" aria-expanded="${isOpen}" aria-controls="acte-faq-${idx}" data-faq-index="${idx}">
                  <span class="gyn-faq-symbol" aria-hidden="true">${isOpen ? "−" : "+"}</span>
                  <span class="gyn-faq-question">${escapeHtml(item.q)}</span>
                </button>
                <div class="gyn-faq-panel" id="acte-faq-${idx}" ${isOpen ? "" : "hidden"}>
                  <p>${escapeHtml(item.a)}</p>
                </div>
              </div>`;
            })
            .join("")}
        </div>
      </section>

      <div class="acte-cta-box">
        <a href="rendez-vous.html?motif=${encodeURIComponent(act.title)}" class="btn btn--solid-prune btn--lg">
          <span>${escapeHtml(ap.bookCta)}</span>
          <span aria-hidden="true">${arrow}</span>
        </a>
      </div>

      <aside class="acte-others">
        <h3>${escapeHtml(ap.otherActsHeading)}</h3>
        <div class="acte-others__grid">
          ${otherActs
            .map(
              (other) => `
              <a href="acte.html?id=${encodeURIComponent(other.id)}" class="acte-other-pill">
                ${escapeHtml(other.title)}
              </a>`
            )
            .join("")}
        </div>
      </aside>
    `;
  }

  /* --------------------------------------------------------------------------
   * Home Page: Doctor Mini-CV Profile Card (index.html)
   * -------------------------------------------------------------------------- */
  function renderDoctorCvCard(dict) {
    const mount = document.getElementById("doctor-cv-mount");
    if (!mount || !dict.homeSections) return;

    const hs = dict.homeSections;
    const arrow = dict.dir === "rtl" ? "←" : "→";

    mount.innerHTML = `
      <article class="doctor-cv-card">
        <div class="doctor-cv__profile">
          <div class="doctor-cv__avatar-ring">
            <img
              src="assets/images/dr-sanae-melaim.png"
              alt="${escapeHtml(hs.cvName)}"
              class="doctor-cv__avatar"
              width="175"
              height="175"
            />
          </div>
          <h2 class="doctor-cv__name">${escapeHtml(hs.cvName)}</h2>
          <p class="doctor-cv__role">${escapeHtml(hs.cvRole)}</p>
          <a class="doctor-cv__ig" href="${escapeHtml(CONFIG.instagramUrl)}" target="_blank" rel="noopener noreferrer">
            <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            <span>${escapeHtml(CONFIG.instagramHandle)}</span>
          </a>
        </div>

        <div class="doctor-cv__details">
          <h2 class="doctor-cv__section-title">${escapeHtml(hs.cvEyebrow)}</h2>

          <div class="doctor-cv__columns">
            <div class="doctor-cv__group">
              <h3 class="doctor-cv__heading">${escapeHtml(hs.cvExpTitle)}</h3>
              <ul class="doctor-cv__list">
                ${hs.cvExpItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>

            <div class="doctor-cv__group">
              <h3 class="doctor-cv__heading">${escapeHtml(hs.cvDipTitle)}</h3>
              <ul class="doctor-cv__list">
                ${hs.cvDipItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="doctor-cv__footer">
            <a href="cabinet.html" class="specialty-card__cta">
              <span>${escapeHtml(hs.cvMoreCta)}</span>
              <span aria-hidden="true">${arrow}</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /* --------------------------------------------------------------------------
   * Home Page: 3 Featured Specialty Cards
   * -------------------------------------------------------------------------- */
  function renderHomeSpecialtiesPreview(dict) {
    const grid = document.getElementById("home-specialties-preview");
    if (!grid) return;

    const arrow = dict.dir === "rtl" ? "←" : "→";
    const featured = dict.specialties.items.slice(0, 3);

    grid.innerHTML = featured
      .map(
        (item, idx) => `
        <a href="index.html#actes" class="quick-pillar-card">
          <div class="quick-pillar-card__top">
            <span class="specialty-tag">${escapeHtml(item.duration)}</span>
            <span class="quick-pillar-card__num" aria-hidden="true">0${idx + 1}</span>
          </div>
          <h3 class="quick-pillar-card__title">${escapeHtml(item.title)}</h3>
          <span class="quick-pillar-card__arrow" aria-hidden="true">${arrow}</span>
        </a>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
   * Practice Stats & Team (cabinet.html)
   * -------------------------------------------------------------------------- */
  function renderPractice(dict) {
    const statsEl = document.getElementById("practice-stats");
    if (statsEl) {
      statsEl.innerHTML = dict.practice.highlights
        .map(
          (item) => `
          <article class="stat-card ${item.image ? "stat-card--photo" : ""}">
            ${
              item.image
                ? `<div class="stat-card__media ${item.mediaMode === "logo" ? "stat-card__media--logo" : ""}">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.number)}" ${item.position ? `style="object-position:${escapeHtml(item.position)}"` : ""} loading="lazy" />
                  </div>`
                : ""
            }
            <div class="stat-card__body">
              <strong class="stat-card__num">${escapeHtml(item.number)}</strong>
              <span class="stat-card__label">${escapeHtml(item.label)}</span>
            </div>
          </article>`
        )
        .join("");
    }

    const teamEl = document.getElementById("team-list");
    if (teamEl) {
      teamEl.innerHTML = dict.practice.team
        .map(
          (member, idx) => `
          <article class="team-card">
            ${
              idx === 0
                ? `<div class="team-card__head">
                    <div class="doctor-cv__avatar-ring doctor-cv__avatar-ring--sm">
                      <img src="assets/images/dr-sanae-melaim.png" alt="${escapeHtml(member.name)}" class="doctor-cv__avatar" width="175" height="175" />
                    </div>
                    <div>
                      <span class="team-card__role">${escapeHtml(member.role)}</span>
                      <h3 class="team-card__name">${escapeHtml(member.name)}</h3>
                    </div>
                  </div>`
                : `<span class="team-card__role">${escapeHtml(member.role)}</span>
                   <h3 class="team-card__name">${escapeHtml(member.name)}</h3>`
            }
            <p class="team-card__bio">${escapeHtml(member.bio)}</p>
            <ul class="team-card__creds">
              ${member.credentials.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }
  }

  /* --------------------------------------------------------------------------
   * Specialties Filter & Grid (specialites.html)
   * -------------------------------------------------------------------------- */
  function renderSpecialtyFilters(dict) {
    const container = document.getElementById("specialty-filters");
    if (!container) return;

    container.innerHTML = dict.specialties.filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-pill ${state.specialtyFilter === f.id ? "is-active" : ""}"
          role="tab"
          aria-selected="${state.specialtyFilter === f.id}"
          data-specialty-filter="${escapeHtml(f.id)}"
        >
          ${escapeHtml(f.label)}
        </button>`
      )
      .join("");
  }

  function renderSpecialties(dict) {
    const grid = document.getElementById("specialties-grid");
    if (!grid) return;

    const arrow = dict.dir === "rtl" ? "←" : "→";
    const filtered =
      state.specialtyFilter === "all"
        ? dict.specialties.items
        : dict.specialties.items.filter((item) => item.category === state.specialtyFilter);

    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="specialty-card">
          <div class="specialty-card__meta">
            <span class="specialty-tag">${escapeHtml(item.categoryLabel)}</span>
            <span class="specialty-duration" title="${escapeHtml(dict.specialties.durationLabel)}">
              ${escapeHtml(item.duration)}
            </span>
          </div>
          <h3 class="specialty-card__title">${escapeHtml(item.title)}</h3>
          <p class="specialty-card__desc">${escapeHtml(item.desc)}</p>
          <ul class="specialty-card__points">
            ${item.points
              .map(
                (pt) => `
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
                  <span>${escapeHtml(pt)}</span>
                </li>`
              )
              .join("")}
          </ul>
          <div class="specialty-card__actions">
            <a href="rendez-vous.html?motif=${encodeURIComponent(item.title)}" class="specialty-card__cta">
              <span>${escapeHtml(dict.specialties.bookThisCta)}</span>
              <span aria-hidden="true">${arrow}</span>
            </a>
            <a href="acte.html?id=${encodeURIComponent(item.id)}" class="specialty-card__details-link">
              ${escapeHtml(dict.homeSections?.aboutCta || "En Savoir Plus")}
            </a>
          </div>
        </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
   * Booking Form Options & URL Motif Pre-selection (rendez-vous.html)
   * -------------------------------------------------------------------------- */
  function applyUrlMotifIfPresent() {
    const select = document.getElementById("booking-motif");
    if (!select) return;

    const params = new URLSearchParams(window.location.search);
    const requestedMotif = params.get("motif");
    if (!requestedMotif) return;

    const dict = I18N[state.lang];
    const normalized = requestedMotif.toLowerCase();
    let matched = dict.booking.motifs.find((m) =>
      m.toLowerCase().includes(normalized.split(" ")[0])
    );

    if (!matched) {
      const existingCustom = Array.from(select.options).find((o) => o.value === requestedMotif);
      if (!existingCustom) {
        const customOpt = document.createElement("option");
        customOpt.value = requestedMotif;
        customOpt.textContent = requestedMotif;
        select.appendChild(customOpt);
      }
      matched = requestedMotif;
    }
    select.value = matched;
  }

  function renderBookingOptions(dict) {
    const select = document.getElementById("booking-motif");
    if (select) {
      const currentValue = select.value;
      const optionsHtml = [
        `<option value="">${escapeHtml(dict.booking.motifPlaceholder)}</option>`,
        ...dict.booking.motifs.map(
          (m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`
        )
      ].join("");
      select.innerHTML = optionsHtml;
      if (currentValue && dict.booking.motifs.includes(currentValue)) {
        select.value = currentValue;
      } else {
        applyUrlMotifIfPresent();
      }
    }

    const slotGrid = document.getElementById("slot-grid");
    if (slotGrid) {
      const prevChecked = slotGrid.querySelector('input[name="slot"]:checked');
      const checkedId = prevChecked ? prevChecked.value : dict.booking.slots[0].id;
      slotGrid.innerHTML = dict.booking.slots
        .map(
          (slot) => `
          <label class="slot-option">
            <input type="radio" name="slot" value="${escapeHtml(slot.id)}" ${slot.id === checkedId ? "checked" : ""} />
            <span>${escapeHtml(slot.label)}</span>
          </label>`
        )
        .join("");
    }

    const dateInput = document.getElementById("booking-date");
    if (dateInput && !PRERENDER) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }
  }

  function syncPatientTypeForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;

    const dict = I18N[state.lang];
    const isExisting = document.querySelector('input[name="patientType"]:checked')?.value === "existing";
    form.classList.toggle("is-existing-patient", isExisting);

    form.querySelectorAll("[data-new-only]").forEach((el) => {
      el.hidden = isExisting;
    });

    const phoneInput = document.getElementById("patient-phone");
    if (phoneInput) phoneInput.required = !isExisting;

    const motifSelect = document.getElementById("booking-motif");
    if (motifSelect) motifSelect.required = !isExisting;

    const motifLabel = document.getElementById("booking-motif-label");
    if (motifLabel && dict?.booking) {
      motifLabel.textContent = isExisting ? dict.booking.fieldMotifOptional : dict.booking.fieldMotif;
    }

    const errorBox = document.getElementById("booking-error");
    if (errorBox) errorBox.hidden = true;
  }

  function collectBookingFormData() {
    const dict = I18N[state.lang];
    const name = (document.getElementById("patient-name")?.value || "").trim();
    const phone = (document.getElementById("patient-phone")?.value || "").trim();
    const email = (document.getElementById("patient-email")?.value || "").trim();
    const date = (document.getElementById("booking-date")?.value || "").trim();
    const motif = (document.getElementById("booking-motif")?.value || "").trim();
    const notes = (document.getElementById("booking-notes")?.value || "").trim();
    const consent = Boolean(document.getElementById("booking-consent")?.checked);
    const patientTypeEl = document.querySelector('input[name="patientType"]:checked');
    const isExisting = patientTypeEl?.value === "existing";
    const patientType = isExisting ? dict.booking.patientExisting : dict.booking.patientNew;
    const slotEl = document.querySelector('input[name="slot"]:checked');
    const slotObj = dict.booking.slots.find((s) => s.id === slotEl?.value) || dict.booking.slots[0];

    return { name, phone, email, date, motif, notes, consent, isExisting, patientType, slotLabel: slotObj.label };
  }

  function composeBookingWhatsAppMessage(data) {
    const lines = [
      `Demande de rendez-vous — ${CONFIG.practiceShortName} (${CONFIG.addressLine1})`,
      `Patiente : ${data.name || "-"} (${data.patientType})`
    ];
    if (data.phone) lines.push(`Téléphone : ${data.phone}`);
    if (data.motif) lines.push(`Motif : ${data.motif}`);
    const datePart = !data.isExisting && data.date ? ` · Date souhaitée : ${data.date}` : "";
    lines.push(`Préférence : ${data.slotLabel}${datePart}`);
    if (!data.isExisting && data.notes) lines.push(`Notes : ${data.notes}`);
    return lines.join("\n");
  }

  function validateBooking(data) {
    const dict = I18N[state.lang];
    if (data.isExisting) {
      if (!data.name || !data.consent) {
        return dict.booking.errRequired;
      }
      return null;
    }
    if (!data.name || !data.phone || !data.motif || !data.consent) {
      return dict.booking.errRequired;
    }
    const digitsOnly = data.phone.replace(/\D/g, "");
    if (digitsOnly.length < 8) {
      return dict.booking.errPhone;
    }
    return null;
  }

  /* --------------------------------------------------------------------------
   * Articles & Reading Modal (conseils.html)
   * -------------------------------------------------------------------------- */
  function renderArticles(dict) {
    const grid = document.getElementById("articles-grid");
    if (!grid) return;

    const arrow = dict.dir === "rtl" ? "←" : "→";
    grid.innerHTML = dict.articles.items
      .map(
        (article) => `
        <article class="article-card">
          <div class="article-card__meta">
            <span class="article-tag">${escapeHtml(article.tag)}</span>
            <span class="article-time">${escapeHtml(article.readTime)} ${escapeHtml(dict.articles.readingTime)}</span>
          </div>
          <h3 class="article-card__title">${escapeHtml(article.title)}</h3>
          <p class="article-card__excerpt">${escapeHtml(article.excerpt)}</p>
          <button type="button" class="article-card__btn" data-open-article="${escapeHtml(article.id)}">
            <span>${escapeHtml(dict.articles.readMore)}</span>
            <span aria-hidden="true">${arrow}</span>
          </button>
        </article>`
      )
      .join("");
  }

  function openArticleModal(articleId) {
    const dict = I18N[state.lang];
    const article = dict.articles.items.find((a) => a.id === articleId);
    const modal = document.getElementById("article-modal");
    if (!article || !modal) return;

    state.lastFocusedBeforeModal = document.activeElement;

    document.getElementById("modal-tag").textContent = `${article.tag} · ${article.readTime} ${dict.articles.readingTime}`;
    document.getElementById("modal-title").textContent = article.title;

    const contentHtml = article.content
      .map((block) => {
        let html = "";
        if (block.heading) html += `<h3>${escapeHtml(block.heading)}</h3>`;
        if (block.text) html += `<p>${escapeHtml(block.text)}</p>`;
        if (block.bullets) {
          html += `<ul>${block.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`;
        }
        return html;
      })
      .join("");

    document.getElementById("modal-content").innerHTML = contentHtml;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close")?.focus();
  }

  function closeArticleModal() {
    const modal = document.getElementById("article-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (state.lastFocusedBeforeModal && typeof state.lastFocusedBeforeModal.focus === "function") {
      state.lastFocusedBeforeModal.focus();
    }
  }

  /* --------------------------------------------------------------------------
   * FAQ Filters & Accordion (conseils.html)
   * -------------------------------------------------------------------------- */
  function renderFaqFilters(dict) {
    const container = document.getElementById("faq-filters");
    if (!container) return;

    container.innerHTML = dict.faq.categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${state.faqFilter === cat.id ? "is-active" : ""}"
          role="tab"
          aria-selected="${state.faqFilter === cat.id}"
          data-faq-filter="${escapeHtml(cat.id)}"
        >
          ${escapeHtml(cat.label)}
        </button>`
      )
      .join("");
  }

  function renderFaqList(dict) {
    const list = document.getElementById("faq-list");
    if (!list) return;

    const filtered =
      state.faqFilter === "all"
        ? dict.faq.items
        : dict.faq.items.filter((item) => item.cat === state.faqFilter);

    list.innerHTML = filtered
      .map((item, idx) => {
        const isOpen = idx === state.openFaqIndex;
        return `
        <div class="faq-item ${isOpen ? "is-open" : ""}">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${isOpen}"
            aria-controls="faq-panel-${idx}"
            data-faq-index="${idx}"
          >
            <span>${escapeHtml(item.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-panel" id="faq-panel-${idx}" ${isOpen ? "" : "hidden"}>
            <p>${escapeHtml(item.a)}</p>
          </div>
        </div>`;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
   * Practical Info, Today Highlight & Emergency Signs (rendez-vous.html)
   * -------------------------------------------------------------------------- */
  function renderPracticalInfo(dict) {
    const accessEl = document.getElementById("access-list");
    if (accessEl) {
      accessEl.innerHTML = dict.practical.accessDetails
        .map(
          (line) => `
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
            <span>${escapeHtml(line)}</span>
          </li>`
        )
        .join("");
    }

    const hoursEl = document.getElementById("hours-list");
    if (hoursEl) {
      const jsDay = new Date().getDay();
      // Capture statique : aucun jour surligné (le navigateur le recalcule au chargement)
      const todayIndex = PRERENDER ? -1 : jsDay === 0 ? 6 : jsDay - 1;

      hoursEl.innerHTML = dict.practical.hours
        .map(
          (row, idx) => `
          <div class="hours-row ${idx === todayIndex ? "is-today" : ""}">
            <dt>${escapeHtml(row.day)}</dt>
            <dd>${escapeHtml(row.time)}</dd>
          </div>`
        )
        .join("");
    }

    const signsEl = document.getElementById("emergency-signs");
    if (signsEl) {
      signsEl.innerHTML = dict.practical.emergencySigns
        .map((sign) => `<li>${escapeHtml(sign)}</li>`)
        .join("");
    }
  }

  /* --------------------------------------------------------------------------
   * Footer Interactive Contact Icons (Reveal Number + Mobile Dialer / WhatsApp)
   * -------------------------------------------------------------------------- */
  function isTouchMobileDevice() {
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
  }

  function handleFooterContactClick(key) {
    const dict = I18N[state.lang];
    const f = dict.footer;
    const panel = document.getElementById("footer-contact-reveal");
    if (!panel) return;

    const map = {
      whatsapp: {
        label: f.labelWhatsapp,
        display: CONFIG.whatsappDisplay || CONFIG.phonePersoDisplay || CONFIG.phoneDisplay,
        href: buildWhatsAppUrl(
          state.lang === "ar"
            ? "السلام عليكم، أرغب في حجز موعد بعيادة الدكتورة سناء ملايم."
            : state.lang === "en"
            ? "Hello, I would like to book an appointment with Dr Sanae Melaim."
            : "Bonjour, je souhaite prendre rendez-vous avec le Dr Sanae Melaim."
        ),
        actionLabel: f.actionWhatsapp,
        isExternal: true
      },
      fixe: {
        label: f.labelCabinetFixe,
        display: CONFIG.cabinetFixeDisplay,
        href: CONFIG.cabinetFixeHref,
        actionLabel: f.actionCall,
        isExternal: false
      },
      gsm: {
        label: f.labelPerso,
        display: CONFIG.phonePersoDisplay,
        href: CONFIG.phonePersoHref,
        actionLabel: f.actionCall,
        isExternal: false
      },
      urgence: {
        label: f.labelClinicUrgence,
        display: CONFIG.maternityEmergencyDisplay,
        href: CONFIG.maternityEmergencyHref,
        actionLabel: f.actionCall,
        isExternal: false
      }
    };

    const item = map[key];
    if (!item) return;

    document.querySelectorAll("[data-contact-key]").forEach((btn) => {
      const active = btn.getAttribute("data-contact-key") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-expanded", String(active));
    });

    panel.innerHTML = `
      <div class="footer-reveal__top">
        <span class="footer-reveal__label">${escapeHtml(item.label)}</span>
        <a class="footer-reveal__num" href="${escapeHtml(item.href)}" ${item.isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(item.display)}</a>
      </div>
      <div class="footer-reveal__actions">
        <a class="footer-reveal__btn footer-reveal__btn--primary" href="${escapeHtml(item.href)}" ${item.isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(item.actionLabel)}</a>
        <button type="button" class="footer-reveal__btn" data-copy-number="${escapeHtml(item.display)}">${escapeHtml(f.actionCopy)}</button>
      </div>
    `;
    panel.hidden = false;

    // On mobile phones, directly open the dialer keypad (tel:) or WhatsApp app
    if (isTouchMobileDevice()) {
      if (item.isExternal) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = item.href;
      }
    }
  }

  /* --------------------------------------------------------------------------
   * Event Listeners & UX Polish
   * -------------------------------------------------------------------------- */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest(".lang-btn");
      if (langBtn) {
        const newLang = langBtn.getAttribute("data-lang");
        if (newLang && newLang !== state.lang) {
          if (IS_STATIC && I18N[newLang]) {
            try {
              localStorage.setItem("cabinet_lang", newLang);
            } catch (_) {
              // ignore
            }
            window.location.href = staticPath(newLang, state.page, getCurrentActId()) + window.location.hash;
            return;
          }
          setLanguage(newLang);
        }
        return;
      }

      const galleryDirBtn = e.target.closest("[data-gallery-dir]");
      if (galleryDirBtn) {
        goToGallerySlide(galleryIndex + Number(galleryDirBtn.getAttribute("data-gallery-dir")));
        return;
      }

      const galleryDotBtn = e.target.closest("[data-gallery-goto]");
      if (galleryDotBtn) {
        goToGallerySlide(Number(galleryDotBtn.getAttribute("data-gallery-goto")));
        return;
      }

      const reviewsDirBtn = e.target.closest("[data-reviews-dir]");
      if (reviewsDirBtn) {
        const track = document.getElementById("gyn-reviews-track");
        if (track) {
          const dir = Number(reviewsDirBtn.getAttribute("data-reviews-dir")) || 1;
          const rtlFactor = document.documentElement.dir === "rtl" ? -1 : 1;
          const card = track.querySelector(".gyn-review-card");
          const step = card ? card.getBoundingClientRect().width + 16 : 320;
          track.scrollBy({ left: dir * rtlFactor * step, behavior: "smooth" });
        }
        return;
      }

      const contactBtn = e.target.closest("[data-contact-key]");
      if (contactBtn) {
        handleFooterContactClick(contactBtn.getAttribute("data-contact-key"));
        return;
      }

      const copyBtn = e.target.closest("[data-copy-number]");
      if (copyBtn) {
        const num = copyBtn.getAttribute("data-copy-number");
        if (navigator.clipboard && num) {
          navigator.clipboard.writeText(num).catch(() => {});
        }
        copyBtn.textContent = I18N[state.lang].footer.actionCopied;
        return;
      }

      const specFilterBtn = e.target.closest("[data-specialty-filter]");
      if (specFilterBtn) {
        state.specialtyFilter = specFilterBtn.getAttribute("data-specialty-filter");
        renderSpecialtyFilters(I18N[state.lang]);
        renderSpecialties(I18N[state.lang]);
        localizeLinks();
        return;
      }

      const articleBtn = e.target.closest("[data-open-article]");
      if (articleBtn) {
        openArticleModal(articleBtn.getAttribute("data-open-article"));
        return;
      }

      const faqFilterBtn = e.target.closest("[data-faq-filter]");
      if (faqFilterBtn) {
        state.faqFilter = faqFilterBtn.getAttribute("data-faq-filter");
        state.openFaqIndex = 0;
        renderFaqFilters(I18N[state.lang]);
        renderFaqList(I18N[state.lang]);
        return;
      }

      const faqTrigger = e.target.closest("[data-faq-index]");
      if (faqTrigger) {
        const idx = Number(faqTrigger.getAttribute("data-faq-index"));
        state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
        renderHomeFaq(I18N[state.lang]);
        renderActeDetail(I18N[state.lang]);
        renderFaqList(I18N[state.lang]);
        localizeLinks();
        return;
      }

      // Close desktop acts dropdown on outside click
      const actsDropdown = document.getElementById("nav-acts-dropdown");
      if (actsDropdown && !e.target.closest("#nav-acts-dropdown")) {
        actsDropdown.classList.remove("is-open");
        document.getElementById("nav-acts-toggle")?.setAttribute("aria-expanded", "false");
      }
    });

    // Desktop acts dropdown toggle
    const actsToggle = document.getElementById("nav-acts-toggle");
    const actsDropdown = document.getElementById("nav-acts-dropdown");
    if (actsToggle && actsDropdown) {
      actsToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const nextOpen = !actsDropdown.classList.contains("is-open");
        actsDropdown.classList.toggle("is-open", nextOpen);
        actsToggle.setAttribute("aria-expanded", String(nextOpen));
      });
    }

    // Mobile drawer & acts accordion
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileClose = document.getElementById("mobile-menu-close");
    const mobileBackdrop = document.getElementById("mobile-drawer-backdrop");
    const mobileActsToggle = document.getElementById("mobile-acts-toggle");
    const mobileActsList = document.getElementById("mobile-acts-list");

    const setMobileDrawerOpen = (open) => {
      if (!mobileMenu || !menuToggle) return;
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileMenu.hidden = !open;
      if (mobileBackdrop) mobileBackdrop.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    };

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        setMobileDrawerOpen(!expanded);
      });

      mobileClose?.addEventListener("click", () => setMobileDrawerOpen(false));
      mobileBackdrop?.addEventListener("click", () => setMobileDrawerOpen(false));

      mobileMenu.addEventListener("click", (e) => {
        if (e.target.closest("a")) setMobileDrawerOpen(false);
      });
    }

    if (mobileActsToggle && mobileActsList) {
      mobileActsToggle.addEventListener("click", () => {
        const expanded = mobileActsToggle.getAttribute("aria-expanded") === "true";
        mobileActsToggle.setAttribute("aria-expanded", String(!expanded));
        mobileActsList.hidden = expanded;
      });
    }

    // Booking form submit
    const form = document.getElementById("booking-form");
    const errorBox = document.getElementById("booking-error");
    const successBox = document.getElementById("booking-success");
    const successBody = document.getElementById("booking-success-body");
    const successWaLink = document.getElementById("success-whatsapp-link");

    if (form) {
      form.addEventListener("change", (e) => {
        if (e.target.matches('input[name="patientType"]')) {
          syncPatientTypeForm();
        }
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = collectBookingFormData();
        const err = validateBooking(data);

        if (err) {
          errorBox.textContent = err;
          errorBox.hidden = false;
          return;
        }

        errorBox.hidden = true;
        const dict = I18N[state.lang];
        successBody.textContent = dict.booking.successBody
          .replace("{name}", data.name)
          .replace("{motif}", data.motif || dict.booking.defaultExistingMotif)
          .replace("{slot}", data.slotLabel)
          .replace("{phone}", data.phone);

        if (successWaLink) {
          successWaLink.href = buildWhatsAppUrl(composeBookingWhatsAppMessage(data));
        }

        form.hidden = true;
        successBox.hidden = false;
      });
    }

    const waFormBtn = document.getElementById("booking-whatsapp-btn");
    if (waFormBtn) {
      waFormBtn.addEventListener("click", () => {
        const data = collectBookingFormData();
        const msg = composeBookingWhatsAppMessage(data);
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      });
    }

    const resetBtn = document.getElementById("booking-reset-btn");
    if (resetBtn && form && successBox) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        syncPatientTypeForm();
        form.hidden = false;
        successBox.hidden = true;
        errorBox.hidden = true;
      });
    }

    // Article modal close events
    const modal = document.getElementById("article-modal");
    document.getElementById("modal-close")?.addEventListener("click", closeArticleModal);
    document.getElementById("modal-close-footer")?.addEventListener("click", closeArticleModal);

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeArticleModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeArticleModal();
        const dd = document.getElementById("nav-acts-dropdown");
        if (dd) {
          dd.classList.remove("is-open");
          document.getElementById("nav-acts-toggle")?.setAttribute("aria-expanded", "false");
        }
        const mm = document.getElementById("mobile-menu");
        if (mm && !mm.hidden) setMobileDrawerOpen(false);
      }
    });

    // Header scroll shadow + smart floating CTA visibility
    const header = document.getElementById("site-header");
    const floatingCta = document.getElementById("floating-cta");
    const footerEl = document.querySelector(".site-footer");

    const isNearViewport = (el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight - 40 && r.bottom > 60;
    };

    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle("is-scrolled", y > 24);
      if (floatingCta) {
        floatingCta.classList.toggle("is-visible", y > 440 && !isNearViewport(footerEl));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    // Gentle progressive scroll reveal (elements stay visible by default; never trapped invisible)
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const markRevealed = (el) => {
      el.classList.remove("reveal--pending");
      el.classList.add("is-revealed");
    };
    const revealVisibleOrPassed = () => {
      revealEls.forEach((el) => {
        if (!el.classList.contains("is-revealed") && el.getBoundingClientRect().top <= window.innerHeight + 80) {
          markRevealed(el);
        }
      });
    };

    if (!prefersReduced && "IntersectionObserver" in window) {
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight + 40) {
          el.classList.add("reveal--pending");
        } else {
          markRevealed(el);
        }
      });
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              markRevealed(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
      );
      revealEls.forEach((el) => {
        if (el.classList.contains("reveal--pending")) observer.observe(el);
      });
      window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
      window.addEventListener("hashchange", revealVisibleOrPassed);
    } else {
      revealEls.forEach(markRevealed);
    }
  }

  /* --------------------------------------------------------------------------
   * Init
   * -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    mountSharedLayout();
    applyClinicConfig();
    setLanguage(IS_STATIC ? STATIC_LANG : getStoredLang());
    if (PRERENDER) {
      // Capture du build : HTML neutre, sans écouteurs ni animations jouées
      document.documentElement.setAttribute("data-prerendered", "true");
      return;
    }
    bindEvents();
    startGalleryAutoplay();
  });
})();
