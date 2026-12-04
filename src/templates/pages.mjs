/**
 * Contenu (<main>) des cinq pages. Tout le texte vient de js/i18n.js.
 * Le balisage reprend celui des anciennes pages HTML et des fonctions render*
 * de js/app.js, pour que le rendu reste identique.
 */
import { esc, icons, arrow, whatsappUrl } from "./helpers.mjs";

function eyebrow(text, extraClass = "") {
  return `<p class="eyebrow${extraClass}">
            <span class="eyebrow__dot" aria-hidden="true"></span>
            <span>${esc(text)}</span>
          </p>`;
}

function pageHero(eyebrowText, title, subtitle) {
  return `    <section class="page-hero">
      <div class="container">
        <div class="page-hero__inner reveal">
          ${eyebrow(eyebrowText)}
          <h1 class="page-hero__title">${esc(title)}</h1>
          <p class="page-hero__subtitle">${esc(subtitle)}</p>
        </div>
      </div>
    </section>`;
}

/* ------------------------------------------------------------------------ */
/* Accueil                                                                  */
/* ------------------------------------------------------------------------ */
function home(ctx) {
  const { dict, config, href } = ctx;
  const featured = dict.specialties.items.slice(0, 3);
  const main = `    <section class="hero" id="accueil">
      <div class="hero__bg-accent" aria-hidden="true"></div>
      <div class="container">
        <div class="hero__centered reveal">
          ${eyebrow(dict.hero.eyebrow)}

          <h1 class="hero__title">
            <span class="hero__title-main">${esc(dict.hero.titleStart)}</span>
            <em class="hero__accent">${esc(dict.hero.titleAccent)}</em>
          </h1>

          <p class="hero__subtitle">${esc(dict.hero.subtitle)}</p>

          <div class="hero__actions">
            <a href="${href("rendez-vous/")}" class="btn btn--primary btn--lg">
              ${icons.calendar}
              <span>${esc(dict.hero.ctaPrimary)}</span>
            </a>
            <a href="${esc(config.phoneHref)}" class="btn btn--outline btn--lg">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${icons.phonePath}</svg>
              <span class="ltr-number">${esc(config.phoneDisplay)}</span>
            </a>
          </div>

          <div class="hero__meta-pill">
            <strong>${esc(dict.contact.addressLine1)}</strong>
            <span aria-hidden="true">·</span>
            <span>${esc(dict.contact.addressLine2)}</span>
            <span aria-hidden="true">·</span>
            <span>${esc(dict.practice.languagesList)}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--compact section--linen">
      <div class="container">
        <div class="quick-pillars-grid reveal" id="home-specialties-preview">${featured
          .map(
            (item) => `
          <a href="${href("specialites/")}" class="quick-pillar-card">
            <span class="specialty-tag">${esc(item.duration)}</span>
            <h3 class="quick-pillar-card__title">${esc(item.title)}</h3>
            <span class="quick-pillar-card__arrow" aria-hidden="true">${arrow(dict)}</span>
          </a>`
          )
          .join("")}
        </div>
      </div>
    </section>`;
  return { main };
}

/* ------------------------------------------------------------------------ */
/* Le Cabinet                                                               */
/* ------------------------------------------------------------------------ */
function cabinet(ctx) {
  const { dict, href } = ctx;
  const p = dict.practice;
  const main = `${pageHero(p.eyebrow, p.title, p.lead)}

    <section class="section">
      <div class="container">
        <div class="practice__grid">
          <div class="practice__media reveal">
            <figure class="portrait-frame">
              <img
                src="/assets/images/doctor-portrait.svg"
                alt="${esc(p.doctorImgAlt)}"
                width="640"
                height="800"
              />
            </figure>

            <div class="practice__stats" id="practice-stats">${p.highlights
              .map(
                (item) => `
              <div class="stat-card">
                <strong class="stat-card__num">${esc(item.number)}</strong>
                <span class="stat-card__label">${esc(item.label)}</span>
              </div>`
              )
              .join("")}
            </div>
          </div>

          <div class="practice__content reveal">
            <blockquote class="editorial-quote">${esc(p.philosophyQuote)}</blockquote>

            <div class="languages-pill">
              ${icons.globe}
              <span>${esc(p.languagesLabel)}</span>
              <strong>${esc(p.languagesList)}</strong>
            </div>

            <div class="team-list" id="team-list">${p.team
              .map(
                (member) => `
              <article class="team-card">
                <span class="team-card__role">${esc(member.role)}</span>
                <h3 class="team-card__name">${esc(member.name)}</h3>
                <p class="team-card__bio">${esc(member.bio)}</p>
                <ul class="team-card__creds">
                  ${member.credentials.map((c) => `<li>${esc(c)}</li>`).join("")}
                </ul>
              </article>`
              )
              .join("")}
            </div>

            <div class="section__footer-cta" style="text-align: start;">
              <a href="${href("rendez-vous/")}" class="btn btn--primary btn--lg">${esc(dict.nav.bookCta)}</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  return { main };
}

/* ------------------------------------------------------------------------ */
/* Spécialités                                                              */
/* ------------------------------------------------------------------------ */
function specialites(ctx) {
  const { dict, href } = ctx;
  const s = dict.specialties;
  const filters = s.filters
    .map((f) => {
      const active = f.id === "all";
      return `
          <button
            type="button"
            class="filter-pill${active ? " is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-specialty-filter="${esc(f.id)}"
          >
            ${esc(f.label)}
          </button>`;
    })
    .join("");

  const cards = s.items
    .map(
      (item) => `
          <article class="specialty-card" data-category="${esc(item.category)}">
            <div class="specialty-card__meta">
              <span class="specialty-tag">${esc(item.categoryLabel)}</span>
              <span class="specialty-duration" title="${esc(s.durationLabel)}">
                ${esc(item.duration)}
              </span>
            </div>
            <h3 class="specialty-card__title">${esc(item.title)}</h3>
            <p class="specialty-card__desc">${esc(item.desc)}</p>
            <ul class="specialty-card__points">
              ${item.points
                .map(
                  (pt) => `
              <li>
                ${icons.check}
                <span>${esc(pt)}</span>
              </li>`
                )
                .join("")}
            </ul>
            <a href="${href("rendez-vous/")}?motif=${encodeURIComponent(item.title)}" class="specialty-card__cta">
              <span>${esc(s.bookThisCta)}</span>
              <span aria-hidden="true">${arrow(dict)}</span>
            </a>
          </article>`
    )
    .join("");

  const main = `${pageHero(s.eyebrow, s.title, s.subtitle)}

    <section class="section">
      <div class="container">
        <div class="filter-bar reveal" id="specialty-filters" role="tablist" aria-label="${esc(dict.a11y.specialtyFilters)}">${filters}
        </div>

        <div class="specialties-grid" id="specialties-grid">${cards}
        </div>
      </div>
    </section>`;
  return { main };
}

/* ------------------------------------------------------------------------ */
/* Conseils & FAQ                                                           */
/* ------------------------------------------------------------------------ */
function articleBody(article) {
  return article.content
    .map((block) => {
      let html = "";
      if (block.heading) html += `<h3>${esc(block.heading)}</h3>`;
      if (block.text) html += `<p>${esc(block.text)}</p>`;
      if (block.bullets) html += `<ul>${block.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
      return html;
    })
    .join("");
}

function conseils(ctx) {
  const { dict, href } = ctx;
  const a = dict.articles;
  const f = dict.faq;

  const articleCards = a.items
    .map(
      (article) => `
          <article class="article-card">
            <div class="article-card__meta">
              <span class="article-tag">${esc(article.tag)}</span>
              <span class="article-time">${esc(article.readTime)} ${esc(a.readingTime)}</span>
            </div>
            <h3 class="article-card__title">${esc(article.title)}</h3>
            <p class="article-card__excerpt">${esc(article.excerpt)}</p>
            <button type="button" class="article-card__btn" data-open-article="${esc(article.id)}">
              <span>${esc(a.readMore)}</span>
              <span aria-hidden="true">${arrow(dict)}</span>
            </button>
          </article>`
    )
    .join("");

  // Texte intégral des articles : présent dans le HTML (indexable), affiché dans la modale.
  const articleSources = a.items
    .map(
      (article) => `
      <article id="article-source-${esc(article.id)}" data-modal-tag="${esc(`${article.tag} · ${article.readTime} ${a.readingTime}`)}">
        <h2>${esc(article.title)}</h2>
        <div class="article-source__content">${articleBody(article)}</div>
      </article>`
    )
    .join("");

  const faqFilters = f.categories
    .map((cat) => {
      const active = cat.id === "all";
      return `
          <button
            type="button"
            class="filter-pill${active ? " is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-faq-filter="${esc(cat.id)}"
          >
            ${esc(cat.label)}
          </button>`;
    })
    .join("");

  const faqItems = f.items
    .map((item, idx) => {
      const isOpen = idx === 0;
      return `
          <div class="faq-item${isOpen ? " is-open" : ""}" data-faq-cat="${esc(item.cat)}">
            <button
              type="button"
              class="faq-trigger"
              aria-expanded="${isOpen}"
              aria-controls="faq-panel-${idx}"
              data-faq-index="${idx}"
            >
              <span>${esc(item.q)}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel" id="faq-panel-${idx}"${isOpen ? "" : " hidden"}>
              <p>${esc(item.a)}</p>
            </div>
          </div>`;
    })
    .join("");

  const main = `${pageHero(a.eyebrow, a.title, a.subtitle)}

    <section class="section section--linen" id="conseils">
      <div class="container">
        <div class="articles-grid reveal" id="articles-grid">${articleCards}
        </div>
      </div>
      <div class="article-sources" hidden>${articleSources}
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container container--narrow">
        <div class="section__header section__header--center reveal">
          ${eyebrow(f.eyebrow)}
          <h2 class="section__title">${esc(f.title)}</h2>
          <p class="section__subtitle">${esc(f.subtitle)}</p>
        </div>

        <div class="filter-bar reveal" id="faq-filters" role="tablist" aria-label="${esc(dict.a11y.faqFilters)}">${faqFilters}
        </div>

        <div class="faq-list reveal" id="faq-list">${faqItems}
        </div>
      </div>
    </section>`;

  const afterMain = `
  <div class="modal-backdrop" id="article-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
    <div class="modal-dialog">
      <div class="modal-header">
        <span class="article-tag" id="modal-tag"></span>
        <button type="button" class="modal-close" id="modal-close" aria-label="${esc(dict.a11y.modalClose)}">
          ${icons.close}
        </button>
      </div>
      <div class="modal-body">
        <h2 class="modal-title" id="modal-title"></h2>
        <div class="modal-content" id="modal-content"></div>
      </div>
      <div class="modal-footer">
        <a href="${href("rendez-vous/")}" class="btn btn--primary" id="modal-book-btn">${esc(dict.nav.bookCta)}</a>
        <button type="button" class="btn btn--outline" id="modal-close-footer">${esc(a.closeModal)}</button>
      </div>
    </div>
  </div>
`;
  return { main, afterMain };
}

/* ------------------------------------------------------------------------ */
/* Rendez-vous, accès & urgences                                            */
/* ------------------------------------------------------------------------ */
function rendezVous(ctx) {
  const { dict, config, i18n } = ctx;
  const b = dict.booking;
  const pr = dict.practical;
  const phoneSvg = (sw, cls = "") =>
    `<svg${cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}"${cls ? ' aria-hidden="true"' : ""}>${icons.phonePath}</svg>`;

  const motifOptions = [
    `<option value="">${esc(b.motifPlaceholder)}</option>`,
    ...b.motifs.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`)
  ].join("");

  const slots = b.slots
    .map(
      (slot, i) => `
                  <label class="slot-option">
                    <input type="radio" name="slot" value="${esc(slot.id)}"${i === 0 ? " checked" : ""} />
                    <span>${esc(slot.label)}</span>
                  </label>`
    )
    .join("");

  const main = `    <section class="section section--booking" id="rendez-vous">
      <div class="container">
        <div class="booking-shell reveal">
          <div class="booking-aside">
            ${eyebrow(b.eyebrow, " eyebrow--light")}
            <h1 class="booking-aside__title">${esc(b.title)}</h1>
            <p class="booking-aside__subtitle">${esc(b.subtitle)}</p>

            <div class="channel-list">
              <a class="channel-card" href="${esc(config.phoneHref)}">
                <span class="channel-card__icon" aria-hidden="true">
                  ${phoneSvg("1.8")}
                </span>
                <span class="channel-card__body">
                  <strong>${esc(b.phoneTitle)}</strong>
                  <small>${esc(b.phoneSub)}</small>
                </span>
                <span class="channel-card__arrow" aria-hidden="true">→</span>
              </a>

              <a class="channel-card" id="direct-whatsapp-link" href="${esc(whatsappUrl(config.whatsappNumber, dict.contact.whatsappGreeting))}" target="_blank" rel="noopener noreferrer">
                <span class="channel-card__icon channel-card__icon--warm" aria-hidden="true">
                  ${icons.chat}
                </span>
                <span class="channel-card__body">
                  <strong>${esc(b.whatsappTitle)}</strong>
                  <small>${esc(b.whatsappSub)}</small>
                </span>
                <span class="channel-card__arrow" aria-hidden="true">↗</span>
              </a>

              <a class="channel-card" href="${esc(config.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">
                <span class="channel-card__icon" aria-hidden="true">
                  ${icons.pin}
                </span>
                <span class="channel-card__body">
                  <strong>${esc(b.locationTitle)}</strong>
                  <small>${esc(b.locationSub)}</small>
                </span>
                <span class="channel-card__arrow" aria-hidden="true">↗</span>
              </a>
            </div>

            <div class="booking-aside__note">
              ${icons.info}
              <p>${esc(b.noteFirstVisit)}</p>
            </div>
          </div>

          <div class="booking-form-wrap">
            <div class="booking-form-header">
              <h2 class="booking-form__title">${esc(b.formTitle)}</h2>
              <p class="booking-form__subtitle">${esc(b.formSubtitle)}</p>
            </div>

            <form id="booking-form" class="booking-form" novalidate>
              <div class="form-group">
                <span class="form-label">${esc(b.fieldPatientType)}</span>
                <div class="segmented-control" role="radiogroup">
                  <label class="segmented-option">
                    <input type="radio" name="patientType" value="new" checked />
                    <span>${esc(b.patientNew)}</span>
                  </label>
                  <label class="segmented-option">
                    <input type="radio" name="patientType" value="existing" />
                    <span>${esc(b.patientExisting)}</span>
                  </label>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="patient-name" class="form-label">${esc(b.fieldName)}</label>
                  <input type="text" id="patient-name" name="name" class="form-input" required autocomplete="name" placeholder="${esc(b.placeholderName)}" />
                </div>
                <div class="form-group">
                  <label for="patient-phone" class="form-label">${esc(b.fieldPhone)}</label>
                  <input type="tel" id="patient-phone" name="phone" class="form-input" required autocomplete="tel" placeholder="${esc(b.placeholderPhone)}" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="patient-email" class="form-label">${esc(b.fieldEmail)}</label>
                  <input type="email" id="patient-email" name="email" class="form-input" autocomplete="email" placeholder="${esc(b.placeholderEmail)}" />
                </div>
                <div class="form-group">
                  <label for="booking-date" class="form-label">${esc(b.fieldDate)}</label>
                  <input type="date" id="booking-date" name="date" class="form-input" />
                </div>
              </div>

              <div class="form-group">
                <label for="booking-motif" class="form-label">${esc(b.fieldMotif)}</label>
                <select id="booking-motif" name="motif" class="form-input form-select" required>${motifOptions}</select>
              </div>

              <div class="form-group">
                <span class="form-label">${esc(b.fieldSlot)}</span>
                <div class="slot-grid" id="slot-grid">${slots}
                </div>
              </div>

              <div class="form-group">
                <label for="booking-notes" class="form-label">${esc(b.fieldNotes)}</label>
                <textarea id="booking-notes" name="notes" rows="3" class="form-input form-textarea" placeholder="${esc(b.placeholderNotes)}"></textarea>
              </div>

              <label class="checkbox-field">
                <input type="checkbox" id="booking-consent" name="consent" required />
                <span>${esc(b.consentLabel)}</span>
              </label>

              <p class="form-error" id="booking-error" role="alert" hidden></p>

              <div class="form-actions">
                <button type="submit" class="btn btn--primary btn--lg">${esc(b.submitBtn)}</button>
                <button type="button" id="booking-whatsapp-btn" class="btn btn--soft btn--lg">${esc(b.submitWhatsappBtn)}</button>
              </div>
            </form>

            <div class="booking-success" id="booking-success" hidden>
              <div class="booking-success__icon" aria-hidden="true">
                ${icons.success}
              </div>
              <h3 class="booking-success__title">${esc(b.successTitle)}</h3>
              <p class="booking-success__body" id="booking-success-body"></p>
              <p class="booking-success__badge">${esc(b.successDemoBadge)}</p>
              <div class="booking-success__actions">
                <a href="#" id="success-whatsapp-link" target="_blank" rel="noopener noreferrer" class="btn btn--primary">${esc(b.successWhatsappCta)}</a>
                <button type="button" id="booking-reset-btn" class="btn btn--outline">${esc(b.successNewBtn)}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--linen" id="infos">
      <div class="container">
        <div class="section__header reveal">
          ${eyebrow(pr.eyebrow)}
          <h2 class="section__title">${esc(pr.title)}</h2>
        </div>

        <div class="practical-grid">
          <div class="practical-card practical-card--map reveal">
            <div class="practical-card__top">
              <div>
                <h3 class="card-heading">${esc(pr.addressTitle)}</h3>
                <p class="address-text">
                  <strong>${esc(dict.contact.addressLine1)}</strong><br />
                  <span>${esc(dict.contact.addressLine2)}</span>
                </p>
              </div>
              <a class="btn btn--outline btn--sm" href="${esc(config.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">
                ${esc(pr.directionsBtn)}
              </a>
            </div>

            <ul class="access-list" id="access-list">${pr.accessDetails
              .map(
                (line) => `
              <li>
                ${icons.checkThin}
                <span>${esc(line)}</span>
              </li>`
              )
              .join("")}
            </ul>

            <div class="map-frame">
              <iframe
                id="clinic-map"
                title="${esc(dict.a11y.mapTitle)}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="${esc(config.mapEmbedSrc)}"
              ></iframe>
            </div>
          </div>

          <div class="practical-stack reveal">
            <div class="practical-card">
              <h3 class="card-heading">${esc(pr.hoursTitle)}</h3>
              <dl class="hours-list" id="hours-list">${pr.hours
                .map(
                  (row) => `
                <div class="hours-row">
                  <dt>${esc(row.day)}</dt>
                  <dd>${esc(row.time)}</dd>
                </div>`
                )
                .join("")}
              </dl>
            </div>

            <div class="practical-card practical-card--soft">
              <h3 class="card-heading">${esc(pr.feesTitle)}</h3>
              <p class="fees-text">${esc(pr.feesText)}</p>
            </div>
          </div>
        </div>

        <div class="emergency-card reveal" id="urgences">
          <div class="emergency-card__header">
            <span class="emergency-badge">
              ${icons.warning}
              <span>${esc(pr.emergencyBadge)}</span>
            </span>
            <h3 class="emergency-card__title">${esc(pr.emergencyTitle)}</h3>
            <p class="emergency-card__intro">${esc(pr.emergencyIntro)}</p>
          </div>

          <div class="emergency-card__body">
            <div>
              <h4 class="emergency-card__sub">${esc(pr.emergencySignsTitle)}</h4>
              <ul class="emergency-signs" id="emergency-signs">
                ${pr.emergencySigns.map((sign) => `<li>${esc(sign)}</li>`).join("")}
              </ul>
            </div>

            <div class="emergency-actions">
              <a href="${esc(config.maternityEmergencyHref)}" class="btn btn--emergency">
                ${phoneSvg("2", ' class="icon-sm"')}
                <span>${esc(pr.callMaternity)}</span> · <span class="ltr-number">${esc(config.maternityEmergencyDisplay)}</span>
              </a>
              <a href="tel:${esc(config.emergencySamu)}" class="btn btn--emergency-outline">
                <span>${esc(pr.callSamu)}</span>
              </a>
              <a href="tel:${esc(config.emergencyAmbulance)}" class="btn btn--emergency-outline">
                <span>${esc(pr.callAmbulance)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  // Données utilisées par app.js pour le formulaire (validation, succès, WhatsApp).
  const fr = i18n.fr;
  const pageData = {
    whatsappNumber: config.whatsappNumber,
    motifs: b.motifs,
    slots: b.slots,
    patientNew: b.patientNew,
    patientExisting: b.patientExisting,
    errRequired: b.errRequired,
    errPhone: b.errPhone,
    successBody: b.successBody,
    // Le message WhatsApp envoyé au secrétariat reste en français, comme avant.
    whatsappMessage: {
      ...config.whatsappBookingMessage,
      practiceShortName: config.practiceShortName,
      addressLine1: fr.contact.addressLine1
    }
  };
  return { main, pageData };
}

export const PAGES = [
  { id: "home", slug: "", titleOf: (d) => d.metaTitle, descOf: (d) => d.pages.homeDesc, render: home },
  { id: "cabinet", slug: "cabinet/", titleOf: (d) => d.pages.cabinetTitle, descOf: (d) => d.pages.cabinetDesc, render: cabinet },
  { id: "specialites", slug: "specialites/", titleOf: (d) => d.pages.specialtiesTitle, descOf: (d) => d.pages.specialtiesDesc, render: specialites },
  { id: "conseils", slug: "conseils/", titleOf: (d) => d.pages.conseilsTitle, descOf: (d) => d.pages.conseilsDesc, render: conseils },
  { id: "rendez-vous", slug: "rendez-vous/", titleOf: (d) => d.pages.rdvTitle, descOf: (d) => d.pages.rdvDesc, render: rendezVous }
];
