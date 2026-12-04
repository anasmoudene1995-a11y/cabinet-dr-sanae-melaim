/**
 * ============================================================================
 * CABINET DR SANAE MELAIM — Interactions (Vanilla JS)
 * Le contenu est entièrement présent dans le HTML généré par scripts/build.mjs.
 * Ce script gère : menu mobile, filtres spécialités & FAQ, accordéon FAQ,
 * lecteur d'articles (modale), formulaire RDV + WhatsApp, jour courant des
 * horaires, bouton WhatsApp flottant, ombre du header et animations
 * d'apparition.
 * ============================================================================
 */
(function () {
  "use strict";

  const pageDataEl = document.getElementById("page-data");
  const DATA = pageDataEl ? JSON.parse(pageDataEl.textContent) : {};

  const state = {
    openFaqIndex: 0,
    lastFocusedBeforeModal: null
  };

  function buildWhatsAppUrl(message) {
    const cleanNumber = String(DATA.whatsappNumber || "").replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  }

  /* --------------------------------------------------------------------------
   * Filtres (spécialités & FAQ) : boutons
   * -------------------------------------------------------------------------- */
  function setActiveFilter(container, attr, value) {
    container.querySelectorAll(`[${attr}]`).forEach((btn) => {
      const active = btn.getAttribute(attr) === value;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function filterSpecialties(value) {
    const container = document.getElementById("specialty-filters");
    if (container) setActiveFilter(container, "data-specialty-filter", value);
    document.querySelectorAll("#specialties-grid .specialty-card").forEach((card) => {
      card.hidden = value !== "all" && card.getAttribute("data-category") !== value;
    });
  }

  /* --------------------------------------------------------------------------
   * FAQ : filtre + accordéon (une seule réponse ouverte)
   * -------------------------------------------------------------------------- */
  function visibleFaqItems() {
    return Array.from(document.querySelectorAll("#faq-list .faq-item")).filter((el) => !el.hidden);
  }

  function renderFaqOpenState() {
    document.querySelectorAll("#faq-list .faq-item").forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      const panel = item.querySelector(".faq-panel");
      const isOpen = Number(trigger.getAttribute("data-faq-index")) === state.openFaqIndex;
      item.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      panel.hidden = !isOpen;
    });
  }

  function filterFaq(value) {
    const container = document.getElementById("faq-filters");
    if (container) setActiveFilter(container, "data-faq-filter", value);
    document.querySelectorAll("#faq-list .faq-item").forEach((item) => {
      item.hidden = value !== "all" && item.getAttribute("data-faq-cat") !== value;
    });
    // Comme auparavant : la première question visible s'ouvre après un changement de filtre.
    const first = visibleFaqItems()[0];
    state.openFaqIndex = first ? Number(first.querySelector(".faq-trigger").getAttribute("data-faq-index")) : -1;
    renderFaqOpenState();
  }

  /* --------------------------------------------------------------------------
   * Lecteur d'articles (conseils)
   * -------------------------------------------------------------------------- */
  function openArticleModal(articleId) {
    const source = document.getElementById(`article-source-${articleId}`);
    const modal = document.getElementById("article-modal");
    if (!source || !modal) return;

    state.lastFocusedBeforeModal = document.activeElement;

    document.getElementById("modal-tag").textContent = source.getAttribute("data-modal-tag") || "";
    document.getElementById("modal-title").textContent = source.querySelector("h2")?.textContent || "";
    document.getElementById("modal-content").innerHTML =
      source.querySelector(".article-source__content")?.innerHTML || "";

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
   * Horaires : surligner le jour courant (lundi = première ligne)
   * -------------------------------------------------------------------------- */
  function highlightToday() {
    const rows = document.querySelectorAll("#hours-list .hours-row");
    if (!rows.length) return;
    const jsDay = new Date().getDay();
    const todayIndex = jsDay === 0 ? 6 : jsDay - 1;
    rows[todayIndex]?.classList.add("is-today");
  }

  /* --------------------------------------------------------------------------
   * Formulaire de rendez-vous
   * -------------------------------------------------------------------------- */
  function applyUrlMotifIfPresent() {
    const select = document.getElementById("booking-motif");
    if (!select || !DATA.motifs) return;

    const requestedMotif = new URLSearchParams(window.location.search).get("motif");
    if (!requestedMotif) return;

    const normalized = requestedMotif.toLowerCase();
    let matched = DATA.motifs.find((m) => m.toLowerCase().includes(normalized.split(" ")[0]));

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

  function collectBookingFormData() {
    const val = (id) => (document.getElementById(id)?.value || "").trim();
    const patientTypeEl = document.querySelector('input[name="patientType"]:checked');
    const slotEl = document.querySelector('input[name="slot"]:checked');
    const slotObj = (DATA.slots || []).find((s) => s.id === slotEl?.value) || (DATA.slots || [])[0] || { label: "" };

    return {
      name: val("patient-name"),
      phone: val("patient-phone"),
      email: val("patient-email"),
      date: val("booking-date"),
      motif: val("booking-motif"),
      notes: val("booking-notes"),
      consent: Boolean(document.getElementById("booking-consent")?.checked),
      patientType: patientTypeEl?.value === "existing" ? DATA.patientExisting : DATA.patientNew,
      slotLabel: slotObj.label
    };
  }

  function composeBookingWhatsAppMessage(data) {
    const t = DATA.whatsappMessage || {};
    const lines = [
      `${t.title} — ${t.practiceShortName} (${t.addressLine1})`,
      `${t.patient} : ${data.name || "-"} (${data.patientType})`,
      `${t.phone} : ${data.phone || "-"}`,
      `${t.motif} : ${data.motif || "-"}`,
      `${t.preference} : ${data.slotLabel}${data.date ? ` · ${t.date} : ${data.date}` : ""}`
    ];
    if (data.notes) lines.push(`${t.notes} : ${data.notes}`);
    return lines.join("\n");
  }

  function validateBooking(data) {
    if (!data.name || !data.phone || !data.motif || !data.consent) {
      return DATA.errRequired;
    }
    if (data.phone.replace(/\D/g, "").length < 8) {
      return DATA.errPhone;
    }
    return null;
  }

  function initBookingForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;

    const dateInput = document.getElementById("booking-date");
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
    applyUrlMotifIfPresent();

    const errorBox = document.getElementById("booking-error");
    const successBox = document.getElementById("booking-success");
    const successBody = document.getElementById("booking-success-body");
    const successWaLink = document.getElementById("success-whatsapp-link");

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
      successBody.textContent = DATA.successBody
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

    document.getElementById("booking-whatsapp-btn")?.addEventListener("click", () => {
      const msg = composeBookingWhatsAppMessage(collectBookingFormData());
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    });

    document.getElementById("booking-reset-btn")?.addEventListener("click", () => {
      form.reset();
      form.hidden = false;
      successBox.hidden = true;
      errorBox.hidden = true;
    });
  }

  /* --------------------------------------------------------------------------
   * Bouton WhatsApp flottant : masqué uniquement tant qu'il recouvrirait
   * le pied de page ou les boutons d'envoi du formulaire de rendez-vous.
   * -------------------------------------------------------------------------- */
  const FAB_AVOID = [".site-footer", ".form-actions", ".booking-success__actions"];

  function updateWhatsappFab() {
    const fab = document.getElementById("whatsapp-fab");
    if (!fab) return;
    const r = fab.getBoundingClientRect();
    const margin = 8;
    const overlaps = FAB_AVOID.some((selector) =>
      Array.from(document.querySelectorAll(selector)).some((el) => {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height) return false; // élément masqué
        return r.left - margin < b.right && r.right + margin > b.left && r.top - margin < b.bottom && r.bottom + margin > b.top;
      })
    );
    fab.classList.toggle("is-hidden", overlaps);
  }

  /* --------------------------------------------------------------------------
   * Événements & finitions UX
   * -------------------------------------------------------------------------- */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const specFilterBtn = e.target.closest("[data-specialty-filter]");
      if (specFilterBtn) {
        filterSpecialties(specFilterBtn.getAttribute("data-specialty-filter"));
        return;
      }

      const articleBtn = e.target.closest("[data-open-article]");
      if (articleBtn) {
        openArticleModal(articleBtn.getAttribute("data-open-article"));
        return;
      }

      const faqFilterBtn = e.target.closest("[data-faq-filter]");
      if (faqFilterBtn) {
        filterFaq(faqFilterBtn.getAttribute("data-faq-filter"));
        return;
      }

      const faqTrigger = e.target.closest("[data-faq-index]");
      if (faqTrigger) {
        const idx = Number(faqTrigger.getAttribute("data-faq-index"));
        state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
        renderFaqOpenState();
      }
    });

    // Menu mobile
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

    // Fermeture de la modale d'article
    const modal = document.getElementById("article-modal");
    document.getElementById("modal-close")?.addEventListener("click", closeArticleModal);
    document.getElementById("modal-close-footer")?.addEventListener("click", closeArticleModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeArticleModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeArticleModal();
    });

    // Ombre du header au défilement + bouton WhatsApp flottant
    const header = document.getElementById("site-header");
    const onScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 24);
      updateWhatsappFab();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.getElementById("booking-form")?.addEventListener("submit", () => requestAnimationFrame(updateWhatsappFab));
    document.getElementById("booking-reset-btn")?.addEventListener("click", () => requestAnimationFrame(updateWhatsappFab));
    onScroll();

    // Animations d'apparition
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
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    highlightToday();
    initBookingForm();
    bindEvents();
  });
})();
