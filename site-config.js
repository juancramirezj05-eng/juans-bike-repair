/**
 * ============================================================================
 * JUANS BIKE REPAIR — ZENTRALE KONFIGURATION (site-config.js)
 * ============================================================================
 * Hier kannst du Adresse, Kontakt, Öffnungszeiten, Preise und Impressumsdaten
 * an einer einzigen Stelle anpassen. Alle Seiten (Startseite, Impressum,
 * Datenschutz) übernehmen deine Änderungen automatisch.
 */

window.SITE_CONFIG = {
  // --- Marken- & Standortdaten ---
  businessName: "Juans Bike Repair",
  district: "Berlin-Reinickendorf",

  street: "Hechelstraße 37",
  zipCity: "13403 Berlin",
  addressIsPlaceholder: false,

  // --- Kontakt & WhatsApp ---
  phoneDisplay: "0152 22740300",
  phoneHref: "tel:+4915222740300",
  whatsappNumber: "4915222740300", // Ohne + oder führende 0
  email: "camilito2201@gmail.com",

  // --- Vorgefertigte WhatsApp-Nachrichten ---
  whatsappMessages: {
    repair:
      "Hallo Juan! Ich habe eine Frage zu einer Fahrradreparatur. Ich schicke dir gleich ein Foto von meinem Rad.",
    hausbesuch:
      "Hallo Juan! Ich interessiere mich für einen Hausbesuch in Berlin-Reinickendorf. Wann hättest du Zeit?",
    vorherNachher:
      "Hallo Juan! Ich habe deine Vorher-Nachher-Beispiele gesehen und möchte mein Fahrrad auch wieder fit machen lassen.",
    klassiker:
      "Hallo Juan! Ich habe ein älteres Fahrrad / einen Klassiker und würde es gerne wieder fahrbereit machen lassen."
  },

  // --- Öffnungszeiten ---
  hours: [
    { days: "Di–Fr", time: "10:00–18:00" },
    { days: "Sa", time: "10:00–14:00" },
    { days: "So–Mo", time: "geschlossen" }
  ],
  homeVisitHoursNote: "Hausbesuche nach Vereinbarung",

  // --- Impressum & Rechtliches ---
  // TODO: Bitte vor dem Livegang vervollständigen:
  legal: {
    ownerName: "Juan [Nachname bitte in site-config.js ergänzen]",
    businessForm: "Einzelunternehmen (Fahrradwerkstatt)",
    vatNote:
      "[Bitte USt-IdNr. gemäß § 27a UStG oder Hinweis zur Kleinunternehmerregelung gemäß § 19 UStG ergänzen]",
    responsibleMStV: "Juan [Nachname bitte in site-config.js ergänzen]",
    lastUpdated: "2026"
  },

  // --- Leistungen & Festpreise (inkl. MwSt., zzgl. Material) ---
  services: [
    {
      id: "schlauch",
      title: "Schlauch- & Reifenwechsel",
      price: 18,
      priceLabel: "ab 18 €",
      badge: "",
      note: "",
      description:
        "Platter Reifen? Wir wechseln Schlauch oder Mantel inkl. Kontrolle von Felge und Felgenband – auch am Hinterrad mit Nabenschaltung."
    },
    {
      id: "bremsen-schaltung",
      title: "Bremsen & Schaltung einstellen",
      price: 25,
      priceLabel: "ab 25 €",
      badge: "",
      note: "",
      description:
        "Schleifende Bremsen oder springende Gänge? Wir justieren Felgen- und Scheibenbremsen sowie Ketten- und Nabenschaltungen präzise."
    },
    {
      id: "kleine-inspektion",
      title: "Kleine Inspektion / Sicherheitscheck",
      price: 49,
      priceLabel: "ab 49 €",
      badge: "",
      note: "",
      description:
        "Gründlicher Sicherheitscheck für Alltag und Saisonstart: Bremsen, Schaltung, Lichtanlage, Reifendruck, Kette und alle Schraubverbindungen."
    },
    {
      id: "grosse-inspektion",
      title: "Große Inspektion komplett",
      price: 89,
      priceLabel: "ab 89 €",
      badge: "Standardräder",
      note: "für Standardräder ohne Motor",
      description:
        "Kompletter Rundum-Service für Standardräder ohne Motor: Bremsen & Schaltung einstellen, Antrieb reinigen & ölen, Lager prüfen und Laufräder kontrollieren."
    },
    {
      id: "ebike-check",
      title: "E-Bike Check & Diagnose",
      price: 39,
      priceLabel: "ab 39 €",
      badge: "E-Bike",
      note: "",
      description:
        "System- und Sicherheitsprüfung für dein Pedelec: Akku, Motor, Display, Kabel, Bremsen und Antrieb – schnell und zuverlässig geprüft."
    },
    {
      id: "grosse-ebike-inspektion",
      title: "Große E-Bike Inspektion",
      price: 150,
      priceLabel: "ab 150 €",
      badge: "E-Bike Komplett",
      featured: true,
      note: "speziell für E-Bikes & Pedelecs",
      description:
        "Kompletter Rundum-Service speziell für E-Bikes: Bremsen & Schaltung einstellen, Antrieb reinigen & schmieren, Akku, Motor, Display & Kabel prüfen, Lager & Verschleißteile kontrollieren."
    },
    {
      id: "laufrad",
      title: "Laufrad zentrieren",
      price: 20,
      priceLabel: "ab 20 €",
      badge: "",
      note: "",
      description:
        "Achter im Rad oder lockere Speichen? Wir richten dein Laufrad sauber im Zentrierständer, damit es wieder rund und stabil läuft."
    }
  ]
};
