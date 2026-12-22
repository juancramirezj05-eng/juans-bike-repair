/**
 * Juans Bike Repair — Interaktive Funktionen (app.js)
 * - Übernimmt zentrale Daten aus site-config.js
 * - Mobile Navigation
 * - Lokaler Kosten-Check (100 % offline/browserbasiert, ohne API-Key)
 * - Native <dialog> Lightbox für Vorher & Nachher
 */

(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  function buildWhatsAppUrl(message) {
    const num = cfg.whatsappNumber || "4915222740300";
    const text = message || (cfg.whatsappMessages && cfg.whatsappMessages.repair) || "";
    return "https://wa.me/" + encodeURIComponent(num) + "?text=" + encodeURIComponent(text);
  }

  function buildMapsUrl() {
    const query = [cfg.street, cfg.zipCity].filter(Boolean).join(", ") || "Berlin-Reinickendorf";
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  /* ------------------------------------------------------------------------
     1. Zentrale Daten aus site-config.js ins DOM synchronisieren
     ------------------------------------------------------------------------ */
  function hydrateFromConfig() {
    const fullAddress = [cfg.street, cfg.zipCity].filter(Boolean).join(", ");

    document.querySelectorAll("[data-config]").forEach(function (el) {
      const key = el.getAttribute("data-config");
      if (key === "businessName" && cfg.businessName) el.textContent = cfg.businessName;
      if (key === "district" && cfg.district) el.textContent = cfg.district;
      if (key === "street" && cfg.street) el.textContent = cfg.street;
      if (key === "zipCity" && cfg.zipCity) el.textContent = cfg.zipCity;
      if (key === "fullAddress" && fullAddress) el.textContent = fullAddress;
      if (key === "phoneDisplay" && cfg.phoneDisplay) el.textContent = cfg.phoneDisplay;
      if (key === "email" && cfg.email) el.textContent = cfg.email;
      if (key === "homeVisitHoursNote" && cfg.homeVisitHoursNote) {
        el.textContent = cfg.homeVisitHoursNote;
      }
      if (cfg.legal) {
        if (key === "legal.ownerName") el.textContent = cfg.legal.ownerName;
        if (key === "legal.businessForm") el.textContent = cfg.legal.businessForm;
        if (key === "legal.vatNote") el.textContent = cfg.legal.vatNote;
        if (key === "legal.responsibleMStV") el.textContent = cfg.legal.responsibleMStV;
      }
    });

    document.querySelectorAll("[data-phone-link]").forEach(function (el) {
      if (cfg.phoneHref) el.setAttribute("href", cfg.phoneHref);
    });

    document.querySelectorAll("[data-email-link]").forEach(function (el) {
      if (cfg.email) el.setAttribute("href", "mailto:" + cfg.email);
    });

    document.querySelectorAll("[data-maps-link]").forEach(function (el) {
      el.setAttribute("href", buildMapsUrl());
    });

    document.querySelectorAll("[data-wa]").forEach(function (el) {
      const topic = el.getAttribute("data-wa");
      const msg =
        (cfg.whatsappMessages && cfg.whatsappMessages[topic]) ||
        (cfg.whatsappMessages && cfg.whatsappMessages.repair) ||
        "";
      el.setAttribute("href", buildWhatsAppUrl(msg));
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("nav-mobile");
    if (!toggle || !drawer) return;

    function closeMenu() {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    function openMenu() {
      drawer.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    toggle.addEventListener("click", function () {
      const isOpen = drawer.classList.contains("is-open");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Lokaler Kosten-Check (#kostencheck)
     ------------------------------------------------------------------------ */
  function normalizeGerman(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss");
  }

  function findServiceById(id) {
    const list = cfg.services || [];
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function estimateIssue(rawText) {
    const text = normalizeGerman(rawText);
    const matched = [];
    const seen = {};

    function addService(id, reason) {
      if (seen[id]) return;
      const svc = findServiceById(id);
      if (svc) {
        seen[id] = true;
        matched.push({
          id: svc.id,
          title: svc.title,
          price: svc.price,
          priceLabel: svc.priceLabel,
          reason: reason
        });
      }
    }

    const isEBike =
      /(e[\s-]?bike|ebike|pedelec|akku|battery|bateria|batarya|batterie|motor|display|bosch|shimano steps|brose|yamaha|electric|elektrisch|elektrycz)/.test(
        text
      );
    const wantsSmallOnly =
      /(kleine|kleiner|nur check|nur diagnose|sicherheitscheck|fruehjahrscheck|saisoncheck|small|basic|safety check|pequena|kuecuek|maly|petite)/.test(
        text
      );
    const wantsBigService =
      /(grosse|grosser|komplett|rundum|vollinspektion|general|ueberholung|wartung|jahresinspektion|inspektion|big|full|complete|grande|completa|bueyuek|duzy|bolshoe|revision)/.test(
        text
      ) && !wantsSmallOnly;
    const wantsSmallService =
      /(kleine|kleiner|sicherheitscheck|fruehjahrscheck|saisoncheck|durchsicht|check|pruefen|diagnose|fehler|diagnostic|chequeo|kontrol|przeglad)/.test(
        text
      );
    const isVintage =
      /(vintage|klassiker|oldtimer|altes|alte|70er|80er|stahlrahmen|hollandrad|rennrad|classic|clasica|klasik|klasycz)/.test(
        text
      );
    const hasFlat =
      /(platt|schlauch|reifen|mantel|ventil|luft|loch|scherbe|aufpumpen|flat|puncture|tire|tyre|tube|pinchazo|camara|cubierta|patlak|lastik|przebit|detk|crev|pneu|прокол|камер|покрыш)/.test(text);
    const hasBrakeOrGear =
      /(brems|schleif|quietsch|belag|belaege|schalt|gang|gaenge|kette|umwerfer|bowdenzug|springt|springen|rutscht|brake|gear|shift|chain|rubbing|skipping|freno|cambio|cadena|fren|vites|hamul|przerzut|frein|vitesse|тормоз|передач|цеп)/.test(
        text
      );
    const hasWheelWobble =
      /(achter|\bacht\b|eiert|unrund|speiche|laufrad|felge|zentrier|wobble|true|wheel|spoke|descentr|radio|jant|akort|osemk|szprych|voil|восьмер|спиц|колес)/.test(text);

    // 1. E-Bike-Logik zuerst (damit Große E-Bike Inspektion ab 150 € sauber greift)
    if (isEBike) {
      if (wantsBigService) {
        addService(
          "grosse-ebike-inspektion",
          "Kompletter Rundum-Service speziell für E-Bikes (inkl. Antrieb, Bremsen, Schaltung & Elektrik)"
        );
      } else if (wantsSmallService || (!hasFlat && !hasBrakeOrGear && !hasWheelWobble)) {
        addService(
          "ebike-check",
          "System-, Akku-, Motor- & Sicherheitscheck für dein E-Bike"
        );
      }
    } else if (wantsBigService) {
      addService(
        "grosse-inspektion",
        "Kompletter Rundum-Service für Standardräder ohne Motor"
      );
    } else if (wantsSmallService) {
      addService("kleine-inspektion", "Sicherheitscheck für Bremsen, Schaltung, Licht & Antrieb");
    }

    // 2. Einzelarbeiten ergänzen (falls nicht schon durch eine große Inspektion abgedeckt)
    const hasFullInspection =
      Boolean(seen["grosse-inspektion"]) || Boolean(seen["grosse-ebike-inspektion"]);

    if (hasFlat) {
      addService("schlauch", "Schlauch- oder Mantelwechsel inkl. Felgen- & Felgenbandcheck");
    }

    if (hasBrakeOrGear && !hasFullInspection) {
      addService("bremsen-schaltung", "Präzises Einstellen von Bremsen und/oder Schaltung");
    }

    if (hasWheelWobble) {
      addService("laufrad", "Laufrad sauber im Zentrierständer richten");
    }

    // 3. Klassiker-Hinweis, falls nur altes Rad beschrieben wurde
    if (matched.length === 0 && isVintage) {
      addService(
        "grosse-inspektion",
        "Perfekt, um ein älteres Rad oder Vintage-Rennrad wieder komplett fit zu machen"
      );
    }

    const total = matched.reduce(function (sum, item) {
      return sum + item.price;
    }, 0);

    return {
      matched: matched,
      total: total,
      isEBike: isEBike,
      isVintage: isVintage
    };
  }

  function initKostenCheck() {
    const form = document.getElementById("kostencheck-form");
    const textarea = document.getElementById("kostencheck-input");
    const resultBox = document.getElementById("kostencheck-result");
    if (!form || !textarea || !resultBox) return;

    function renderResult(rawText) {
      const i18n = window.JUANS_I18N ? window.JUANS_I18N.getDict() : null;
      const cc = i18n && i18n.costCheck ? i18n.costCheck : null;
      const lang = window.JUANS_I18N ? window.JUANS_I18N.getLang() : "de";

      function formatPrice(amount) {
        if (lang === "tr") return amount + " €'dan";
        if (lang === "en") return (i18n ? i18n.services.fromPrefix : "from") + " €" + amount;
        return (i18n ? i18n.services.fromPrefix : "ab") + " " + amount + " €";
      }

      const trimmed = rawText.trim();
      if (!trimmed) {
        resultBox.classList.remove("kostencheck-result--active");
        resultBox.innerHTML =
          '<div class="kostencheck-result__placeholder">' +
          "<strong>" +
          escapeHtml(cc ? cc.needInputStrong : "Bitte beschreib kurz, was an deinem Fahrrad los ist.") +
          "</strong>" +
          escapeHtml(cc ? cc.needInputText : "Zum Beispiel: „Hinterreifen platt“, „Bremsen schleifen“ oder „Große E-Bike Inspektion“.") +
          "</div>";
        textarea.focus();
        return;
      }

      const estimate = estimateIssue(trimmed);
      resultBox.classList.add("kostencheck-result--active");

      let itemsHtml = "";
      let summaryHeadline = "";
      let waText = "";

      if (estimate.matched.length > 0) {
        summaryHeadline =
          (cc ? cc.estimatePrefix : "Richtwert: ab") +
          (lang === "en" ? " €" + estimate.total : " " + estimate.total + " €");
        const matchedNames = [];
        estimate.matched.forEach(function (item) {
          const localizedSvc = i18n && i18n.services && i18n.services.items && i18n.services.items[item.id];
          const displayTitle = localizedSvc && localizedSvc.title ? localizedSvc.title : item.title;
          const displayDesc = localizedSvc && localizedSvc.desc ? localizedSvc.desc : item.reason;
          const displayPrice = formatPrice(item.price);
          matchedNames.push(displayTitle + " (" + displayPrice + ")");
          itemsHtml +=
            '<li class="kostencheck-result__item">' +
            "<div>" +
            '<span class="kostencheck-result__item-title">' +
            escapeHtml(displayTitle) +
            "</span>" +
            '<span class="kostencheck-result__item-sub">' +
            escapeHtml(displayDesc) +
            "</span>" +
            "</div>" +
            '<span class="kostencheck-result__item-price">' +
            escapeHtml(displayPrice) +
            "</span>" +
            "</li>";
        });

        waText =
          "Hallo Juan! (" +
          lang.toUpperCase() +
          ")\n" +
          trimmed +
          "\n" +
          matchedNames.join(", ") +
          " (ab " +
          estimate.total +
          " €).";
      } else {
        summaryHeadline = cc ? cc.customHeadline : "Kurzer Foto-Check empfohlen";
        itemsHtml =
          '<li class="kostencheck-result__item">' +
          "<div>" +
          '<span class="kostencheck-result__item-title">' +
          escapeHtml(cc ? cc.customTitle : "Individuelle Einschätzung vorab") +
          "</span>" +
          '<span class="kostencheck-result__item-sub">' +
          escapeHtml(cc ? cc.customSub : "Schick uns einfach deine Beschreibung + 1 Foto per WhatsApp – wir nennen dir direkt einen fairen Festpreis.") +
          "</span>" +
          "</div>" +
          '<span class="kostencheck-result__item-price">' +
          escapeHtml(formatPrice(18)) +
          "</span>" +
          "</li>";

        waText = "Hallo Juan! (" + lang.toUpperCase() + ")\n" + trimmed;
      }

      const waUrl = buildWhatsAppUrl(waText);

      resultBox.innerHTML =
        '<div class="kostencheck-result__eyebrow">' +
        escapeHtml(cc ? cc.resultEyebrow : "Unverbindliche Ersteinschätzung") +
        "</div>" +
        '<div class="kostencheck-result__total">' +
        escapeHtml(summaryHeadline) +
        "</div>" +
        '<ul class="kostencheck-result__list">' +
        itemsHtml +
        "</ul>" +
        '<p class="kostencheck-result__disclaimer">' +
        escapeHtml(cc ? cc.disclaimer : "Alle Preise inkl. MwSt., zzgl. benötigtem Material. Den genauen Festpreis nennen wir dir vorab – per Foto oder direkt in der Werkstatt.") +
        "</p>" +
        '<a class="btn btn--primary" href="' +
        escapeAttr(waUrl) +
        '" target="_blank" rel="noopener noreferrer" id="kostencheck-wa-btn">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
        escapeHtml(cc ? cc.sendWa : "Beschreibung per WhatsApp senden") +
        "</a>";
    }

    window.addEventListener("juans:langchange", function () {
      if (textarea.value.trim() && resultBox.classList.contains("kostencheck-result--active")) {
        renderResult(textarea.value);
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      renderResult(textarea.value);
    });

    document.querySelectorAll("[data-example]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const exampleText = chip.getAttribute("data-example") || "";
        textarea.value = exampleText;
        renderResult(exampleText);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Native <dialog> Lightbox für Vorher & Nachher
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const dialog = document.getElementById("lightbox");
    const cards = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-src]"));
    if (!dialog || cards.length === 0) return;

    const imgEl = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const captionEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    let currentIndex = 0;

    function showIndex(idx) {
      currentIndex = (idx + cards.length) % cards.length;
      const card = cards[currentIndex];
      const src = card.getAttribute("data-lightbox-src") || "";
      const title = card.getAttribute("data-lightbox-title") || "";
      const caption = card.getAttribute("data-lightbox-caption") || "";

      imgEl.src = src;
      imgEl.alt = title;
      titleEl.textContent = title;
      captionEl.textContent = caption;
    }

    cards.forEach(function (card, index) {
      card.addEventListener("click", function () {
        showIndex(index);
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      });
    });

    function closeDialog() {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", closeDialog);
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showIndex(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showIndex(currentIndex + 1);
      });
    }

    // Klick außerhalb der Dialogfläche schließt Lightbox
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        closeDialog();
      }
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") showIndex(currentIndex - 1);
      if (event.key === "ArrowRight") showIndex(currentIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    hydrateFromConfig();
    initMobileNav();
    initKostenCheck();
    initLightbox();
    initReveal();
  });
})();
