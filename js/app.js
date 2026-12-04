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
              <div class="header__side header__side--start">
                <div class="lang-switcher lang-switcher--header" role="group" aria-label="Choisir la langue">
                  <button type="button" class="lang-btn" data-lang="fr" aria-pressed="false">FR</button>
                  <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
                  <button type="button" class="lang-btn" data-lang="ar" aria-pressed="false">ع</button>
                </div>
              </div>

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
                <div class="lang-switcher lang-switcher--mobile" role="group" aria-label="Langue">
                  <button type="button" class="lang-btn" data-lang="fr">Français</button>
                  <button type="button" class="lang-btn" data-lang="en">English</button>
                  <button type="button" class="lang-btn" data-lang="ar">العربية</button>
                </div>
              </div>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById("site-chrome-footer");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer site-footer--compact">
          <div class="container footer-compact">
            <a href="index.html" class="footer-brand__logo-wrap" aria-label="Dr Sanae Melaim — Gynécologie - Obstétrique">
              ${renderBrandLockup("brand-lockup--footer")}
            </a>

            <div class="footer-compact__info">
              <p class="footer-compact__line">
                <strong data-config-text="addressLine1">Bureau 2, 1er étage, Makatib Manarat Fès</strong> ·
                <span data-config-text="addressLine2">Avenue Lalla Aïcha, Ville Nouvelle, Fès</span> ·
                <a data-config-href="phoneHref" href="tel:+212535656565" data-config-text="phoneDisplay">05 35 65 65 65</a> ·
                <a href="rendez-vous.html#urgences" data-i18n="topBar.urgencyLink">Urgences</a>
              </p>
              <p class="footer-compact__copy">
                © <span id="current-year">2026</span> <span data-i18n="nav.brandName">Dr Sanae Melaim</span> — <span data-i18n="footer.rights">Tous droits réservés.</span>
              </p>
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
   * Home Page: 3 Featured Specialty Cards
   * -------------------------------------------------------------------------- */
  function renderHomeSpecialtiesPreview(dict) {
    const grid = document.getElementById("home-specialties-preview");
    if (!grid) return;

    const arrow = dict.dir === "rtl" ? "←" : "→";
    const featured = dict.specialties.items.slice(0, 3);

    grid.innerHTML = featured
      .map(
        (item) => `
        <a href="specialites.html" class="quick-pillar-card">
          <span class="specialty-tag">${escapeHtml(item.duration)}</span>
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
          (member) => `
          <article class="team-card">
            <span class="team-card__role">${escapeHtml(member.role)}</span>
            <h3 class="team-card__name">${escapeHtml(member.name)}</h3>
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

    // Scroll reveal animations
    const revealEls = document.querySelectorAll(".reveal");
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
        { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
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
  });
})();
