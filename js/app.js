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

  const state = {
    page: document.body?.dataset?.page || "home",
    lang: "fr",
    specialtyFilter: "all",
    faqFilter: "all",
    openFaqIndex: 0,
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

  /* --------------------------------------------------------------------------
   * Shared Layout Shell (Top Bar, Sticky Navbar, Footer, Floating CTA)
   * -------------------------------------------------------------------------- */
  function renderBrandLockup(variantClass = "") {
    return `
      <span class="brand-lockup ${variantClass}">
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
          <span class="brand-lockup__divider" aria-hidden="true">
            <svg class="brand-lockup__lotus" viewBox="0 0 28 18" fill="none">
              <path d="M14 16C14 16 10 10.5 14 2C18 10.5 14 16 14 16Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M13 15.5C9.5 14.5 5 11.5 3.5 6.5C8 7 11.5 10.5 13 15.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
              <path d="M15 15.5C18.5 14.5 23 11.5 24.5 6.5C20 7 16.5 10.5 15 15.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="brand-lockup__sub" data-i18n="nav.logoSub">GYNÉCOLOGIE - OBSTÉTRIQUE</span>
        </span>
      </span>
    `;
  }

  function mountSharedLayout() {
    const headerMount = document.getElementById("site-chrome-header");
    if (headerMount) {
      const active = (id) => (state.page === id ? "is-current" : "");
      headerMount.innerHTML = `
        <a class="skip-link" href="#main-content">Aller au contenu principal</a>

        <header class="site-header" id="site-header">
          <div class="container header__centered">
            <div class="header__top-row">
              <div class="header__side header__side--start" aria-hidden="true"></div>

              <a href="index.html" class="brand brand--centered" aria-label="Accueil - Dr Sanae Melaim — Gynécologie - Obstétrique">
                ${renderBrandLockup()}
              </a>

              <div class="header__side header__side--end">
                <a href="rendez-vous.html" class="btn btn--primary btn--sm" data-i18n="nav.bookCta">Prendre rendez-vous</a>
                <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Ouvrir le menu">
                  <span class="menu-toggle__line"></span>
                  <span class="menu-toggle__line"></span>
                  <span class="menu-toggle__line"></span>
                </button>
              </div>
            </div>

            <nav class="main-nav main-nav--centered" aria-label="Navigation principale">
              <a href="index.html" class="nav-link ${active("home")}" data-i18n="nav.home">Accueil</a>
              <a href="cabinet.html" class="nav-link ${active("cabinet")}" data-i18n="nav.practice">Le Cabinet</a>
              <a href="specialites.html" class="nav-link ${active("specialites")}" data-i18n="nav.specialties">Spécialités</a>
              <a href="conseils.html" class="nav-link ${active("conseils")}" data-i18n="nav.articles">Conseils &amp; FAQ</a>
              <a href="rendez-vous.html#infos" class="nav-link ${active("rendez-vous")}" data-i18n="nav.practical">Accès &amp; Urgences</a>
            </nav>
          </div>

          <div class="mobile-menu" id="mobile-menu" hidden>
            <div class="container mobile-menu__inner">
              <nav class="mobile-nav" aria-label="Navigation mobile">
                <a href="index.html" class="mobile-nav__link" data-i18n="nav.home">Accueil</a>
                <a href="cabinet.html" class="mobile-nav__link" data-i18n="nav.practice">Le Cabinet</a>
                <a href="specialites.html" class="mobile-nav__link" data-i18n="nav.specialties">Spécialités</a>
                <a href="conseils.html" class="mobile-nav__link" data-i18n="nav.articles">Conseils &amp; FAQ</a>
                <a href="rendez-vous.html#urgences" class="mobile-nav__link" data-i18n="topBar.urgencyLink">Urgences</a>
              </nav>
              <div class="mobile-menu__footer">
                <a href="rendez-vous.html" class="btn btn--primary btn--full" data-i18n="nav.bookCta">Prendre rendez-vous</a>
              </div>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById("site-chrome-footer");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer site-footer--essential">
          <div class="container">
            <div class="footer-essential-grid">
              <!-- 1. Adresse -->
              <div class="footer-col">
                <h4 class="footer-heading" data-i18n="footer.addressTitle">Adresse</h4>
                <p class="footer-address">
                  <strong data-config-text="addressLine1">Bureau 2, 1er étage, Makatib Manarat Fès</strong><br />
                  <span data-config-text="addressLine2">Avenue Lalla Aïcha, Ville Nouvelle, Fès</span>
                </p>
                <a class="contact-icon-btn" data-config-href="googleMapsUrl" href="https://www.google.com/maps/search/?api=1&amp;query=Makatib+Manarat+Fes+Avenue+Lalla+Aicha+Ville+Nouvelle+Fes" target="_blank" rel="noopener noreferrer">
                  <span class="contact-icon-btn__circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 6.5v14.5l6-3 6 3 6-3V3.5l-6 3-6-3-6 3z"/><path d="M9 3.5V18M15 6.5V21"/></svg>
                  </span>
                  <span class="contact-icon-btn__label" data-i18n="footer.btnDirections">Itinéraire</span>
                </a>
              </div>

              <!-- 2. Contact interactif par icônes (WhatsApp, Fixe, GSM, Urgences) -->
              <div class="footer-col">
                <h4 class="footer-heading" data-i18n="footer.contactTitle">Contact &amp; Urgences</h4>
                <div class="footer-contact-icons" role="group" aria-label="Moyens de contact">
                  <button type="button" class="contact-icon-btn contact-icon-btn--wa" data-contact-key="whatsapp" aria-expanded="false">
                    <span class="contact-icon-btn__circle" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.44 1.33-2 1.42-.51.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z"/></svg>
                    </span>
                    <span class="contact-icon-btn__label" data-i18n="footer.btnWhatsapp">WhatsApp</span>
                  </button>

                  <!-- « Fixe Cabinet » et « GSM » : affichés seulement si le numéro est renseigné dans CLINIC_CONFIG -->
                  ${CONFIG.cabinetFixeHref ? `
                  <button type="button" class="contact-icon-btn" data-contact-key="fixe" aria-expanded="false">
                    <span class="contact-icon-btn__circle" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    </span>
                    <span class="contact-icon-btn__label" data-i18n="footer.btnCabinetFixe">Fixe Cabinet</span>
                  </button>
                  ` : ""}

                  ${CONFIG.phonePersoHref ? `
                  <button type="button" class="contact-icon-btn" data-contact-key="gsm" aria-expanded="false">
                    <span class="contact-icon-btn__circle" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18" stroke-width="2.4" stroke-linecap="round"/></svg>
                    </span>
                    <span class="contact-icon-btn__label" data-i18n="footer.btnPerso">GSM</span>
                  </button>
                  ` : ""}

                  <button type="button" class="contact-icon-btn contact-icon-btn--urgent" data-contact-key="urgence" aria-expanded="false">
                    <span class="contact-icon-btn__circle" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>
                    </span>
                    <span class="contact-icon-btn__label" data-i18n="footer.btnClinicUrgence">Urgences Clinique</span>
                  </button>
                </div>

                <!-- Panneau qui révèle le numéro au clic -->
                <div class="footer-contact-reveal" id="footer-contact-reveal" hidden></div>
              </div>

              <!-- 3. Code QR Instagram seul (vectoriel haute netteté 100% scannable) -->
              <div class="footer-col footer-col--qr">
                <h4 class="footer-heading" data-i18n="footer.qrTitle">Instagram</h4>
                <a class="footer-qr-bare" data-config-href="instagramUrl" href="https://www.instagram.com/sanae.melaim?bqrl=MzU0eWZmOXo4N2xl" target="_blank" rel="noopener noreferrer" aria-label="Scanner ou ouvrir Instagram @sanae.melaim">
                  <img src="assets/images/qr-instagram.svg" alt="Code QR Instagram @sanae.melaim" class="footer-qr-img" width="136" height="156" />
                </a>
              </div>
            </div>

            <div class="footer-essential-bottom">
              <p>© <span id="current-year">2026</span> <span data-i18n="nav.brandName">Dr Sanae Melaim</span> — <span data-i18n="footer.rights">Tous droits réservés.</span></p>
              <span class="lang-switcher lang-switcher--discreet" role="group" aria-label="Langue">
                <button type="button" class="lang-btn" data-lang="fr" aria-pressed="false">FR</button>
                <span aria-hidden="true">·</span>
                <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
                <span aria-hidden="true">·</span>
                <button type="button" class="lang-btn" data-lang="ar" aria-pressed="false">ع</button>
              </span>
            </div>
          </div>
        </footer>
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
    if (state.page === "conseils") return dict.pages.conseilsTitle;
    if (state.page === "rendez-vous") return dict.pages.rdvTitle;
    return dict.metaTitle;
  }

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;

    try {
      localStorage.setItem("cabinet_lang", lang);
    } catch (_) {
      // ignore
    }

    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir;
    document.title = getPageTitle(dict);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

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

    // Direct WhatsApp greeting link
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
    renderHomeGallery();
    renderDoctorCvCard(dict);
    renderHomeSpecialtiesPreview(dict);
    renderPractice(dict);
    renderSpecialtyFilters(dict);
    renderSpecialties(dict);
    renderBookingOptions(dict);
    renderArticles(dict);
    renderFaqFilters(dict);
    renderFaqList(dict);
    renderPracticalInfo(dict);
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
      <div class="coverflow-stage">
        ${slides
          .map(
            (slide, idx) => `
          <figure class="gallery-card ${idx === galleryIndex ? "is-active" : ""}" data-gallery-goto="${idx}">
            <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(getGalleryCaption(slide))}" class="gallery-card__img" style="object-position:${escapeHtml(slide.position || "center")}" draggable="false" />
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

    requestAnimationFrame(() => updateGalleryTransform(0));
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
        <a href="specialites.html" class="quick-pillar-card">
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
          <div class="stat-card">
            <strong class="stat-card__num">${escapeHtml(item.number)}</strong>
            <span class="stat-card__label">${escapeHtml(item.label)}</span>
          </div>`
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
          <a href="rendez-vous.html?motif=${encodeURIComponent(item.title)}" class="specialty-card__cta">
            <span>${escapeHtml(dict.specialties.bookThisCta)}</span>
            <span aria-hidden="true">${arrow}</span>
          </a>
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
    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }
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
    const patientType =
      patientTypeEl?.value === "existing" ? dict.booking.patientExisting : dict.booking.patientNew;
    const slotEl = document.querySelector('input[name="slot"]:checked');
    const slotObj = dict.booking.slots.find((s) => s.id === slotEl?.value) || dict.booking.slots[0];

    return { name, phone, email, date, motif, notes, consent, patientType, slotLabel: slotObj.label };
  }

  function composeBookingWhatsAppMessage(data) {
    const lines = [
      `Demande de rendez-vous — ${CONFIG.practiceShortName} (${CONFIG.addressLine1})`,
      `Patiente : ${data.name || "-"} (${data.patientType})`,
      `Téléphone : ${data.phone || "-"}`,
      `Motif : ${data.motif || "-"}`,
      `Préférence : ${data.slotLabel}${data.date ? ` · Date souhaitée : ${data.date}` : ""}`
    ];
    if (data.notes) lines.push(`Notes : ${data.notes}`);
    return lines.join("\n");
  }

  function validateBooking(data) {
    const dict = I18N[state.lang];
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
      const todayIndex = jsDay === 0 ? 6 : jsDay - 1;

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
        renderFaqList(I18N[state.lang]);
      }
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        mobileMenu.hidden = expanded;
      });

      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileMenu.hidden = true;
        });
      });
    }

    // Booking form submit
    const form = document.getElementById("booking-form");
    const errorBox = document.getElementById("booking-error");
    const successBox = document.getElementById("booking-success");
    const successBody = document.getElementById("booking-success-body");
    const successWaLink = document.getElementById("success-whatsapp-link");

    if (form) {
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
          .replace("{motif}", data.motif)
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
      if (e.key === "Escape") closeArticleModal();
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

    // Scroll reveal animations (also immediately reveals elements above/in viewport on anchor jumps)
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const revealVisibleOrPassed = () => {
      revealEls.forEach((el) => {
        if (!el.classList.contains("is-revealed") && el.getBoundingClientRect().top <= window.innerHeight + 60) {
          el.classList.add("is-revealed");
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      revealEls.forEach((el) => observer.observe(el));
      window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
      window.addEventListener("hashchange", revealVisibleOrPassed);
      revealVisibleOrPassed();
    } else {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    }
  }

  /* --------------------------------------------------------------------------
   * Init
   * -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    mountSharedLayout();
    applyClinicConfig();
    setLanguage(getStoredLang());
    bindEvents();
    startGalleryAutoplay();
  });
})();
