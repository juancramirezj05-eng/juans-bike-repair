/**
 * Juans Bike Repair — Multi-Language Engine (i18n.js)
 * - 8 instant, offline-ready native languages (DE, EN, ES, TR, AR with RTL, PL, FR, RU)
 * - Plus opt-in "All 130+ Languages" (Google Translate) right inside the header dropdown
 * - Persists user selection in localStorage
 */

(function () {
  "use strict";

  const STORAGE_KEY = "juans_bike_repair_lang";

  const LANGUAGES = [
    { code: "de", short: "DE", flag: "🇩🇪", label: "Deutsch", dir: "ltr" },
    { code: "en", short: "EN", flag: "🇬🇧", label: "English", dir: "ltr" },
    { code: "es", short: "ES", flag: "🇪🇸", label: "Español", dir: "ltr" },
    { code: "tr", short: "TR", flag: "🇹🇷", label: "Türkçe", dir: "ltr" },
    { code: "ar", short: "AR", flag: "🇸🇦", label: "العربية", dir: "rtl" },
    { code: "pl", short: "PL", flag: "🇵🇱", label: "Polski", dir: "ltr" },
    { code: "fr", short: "FR", flag: "🇫🇷", label: "Français", dir: "ltr" },
    { code: "ru", short: "RU", flag: "🇷🇺", label: "Русский", dir: "ltr" }
  ];

  const T = {
    de: {
      pageTitle: "Juans Bike Repair — Fahrradwerkstatt in Berlin-Reinickendorf",
      nav: {
        services: "Leistungen",
        prices: "Preise",
        beforeAfter: "Vorher & Nachher",
        homeVisit: "Hausbesuch",
        contact: "Kontakt",
        costCheck: "Kosten-Check",
        whatsapp: "WhatsApp",
        backHome: "← Zurück zur Startseite",
        moreLanguages: "Alle 130+ Sprachen (Google)",
        chooseAny: "Weitere Sprache wählen:"
      },
      hero: {
        locationPrefix: "Deine Fahrradwerkstatt in",
        titleMain: "Schnelle & faire Fahrradreparatur",
        titleAccent: "im Kiez",
        subtitle:
          "Wir reparieren Cityräder, Rennräder und E-Bikes – ohne lange Wartezeiten. Schick uns ein Foto, wir sagen dir, was es kostet.",
        homeVisitLink: "Auch als Hausbesuch: Wir kommen zu dir nach Hause",
        ctaWa: "Per WhatsApp anfragen",
        ctaCall: "Jetzt anrufen",
        walkIn: "Ohne Termin vorbeikommen"
      },
      promises: [
        "Oft am selben Tag fertig",
        "Transparente Festpreise",
        "Alle Marken & E-Bikes"
      ],
      services: {
        eyebrow: "Leistungen & Preise",
        title: "Klare Festpreise ohne Überraschungen",
        lead:
          "Egal ob schneller Schlauchwechsel, präzise eingestellte Bremsen oder komplette E-Bike-Inspektion – bei uns weißt du immer schon vorher, was auf dich zukommt.",
        fromPrefix: "ab",
        taxNote: "inkl. MwSt., zzgl. Material",
        standardNote: "Standardräder ohne Motor · inkl. MwSt., zzgl. Material",
        footnoteStrong: "Alle Preise inkl. MwSt., zzgl. Material.",
        footnoteRest:
          "Größere Reparaturen besprechen wir immer vorher mit dir – garantiert keine versteckten Kosten.",
        footnoteBtn: "Kosten-Check starten",
        items: {
          schlauch: {
            title: "Schlauch- & Reifenwechsel",
            desc: "Platter Reifen? Wir wechseln Schlauch oder Mantel inkl. Kontrolle von Felge und Felgenband – auch am Hinterrad mit Nabenschaltung."
          },
          "bremsen-schaltung": {
            title: "Bremsen & Schaltung einstellen",
            desc: "Schleifende Bremsen oder springende Gänge? Wir justieren Felgen- und Scheibenbremsen sowie Ketten- und Nabenschaltungen präzise."
          },
          "kleine-inspektion": {
            title: "Kleine Inspektion / Sicherheitscheck",
            desc: "Gründlicher Sicherheitscheck für Alltag und Saisonstart: Bremsen, Schaltung, Lichtanlage, Reifendruck, Kette und alle Schraubverbindungen."
          },
          "grosse-inspektion": {
            badge: "Standardräder",
            title: "Große Inspektion komplett",
            desc: "Kompletter Rundum-Service für Standardräder ohne Motor: Bremsen & Schaltung einstellen, Antrieb reinigen & ölen, Lager prüfen und Laufräder kontrollieren."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "E-Bike Check & Diagnose",
            desc: "System- und Sicherheitsprüfung für dein Pedelec: Akku, Motor, Display, Kabel, Bremsen und Antrieb – schnell und zuverlässig geprüft."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike Komplett",
            title: "Große E-Bike Inspektion",
            desc: "Kompletter Rundum-Service speziell für E-Bikes: Bremsen & Schaltung einstellen, Antrieb reinigen & schmieren, Akku, Motor, Display & Kabel prüfen, Lager & Verschleißteile kontrollieren."
          },
          laufrad: {
            title: "Laufrad zentrieren",
            desc: "Achter im Rad oder lockere Speichen? Wir richten dein Laufrad sauber im Zentrierständer, damit es wieder rund und stabil läuft."
          }
        }
      },
      costCheck: {
        eyebrow: "Kosten-Check",
        title: "Was kostet deine Reparatur ungefähr?",
        lead:
          "Beschreib kurz das Problem an deinem Fahrrad – unser Kosten-Check zeigt dir sofort die passenden Festpreise. Danach kannst du deine Beschreibung mit einem Klick per WhatsApp schicken.",
        label: "Was macht dein Fahrrad gerade?",
        placeholder:
          "Zum Beispiel: Hinterreifen ist platt und die hintere Bremse schleift. Oder: Ich brauche eine große E-Bike Inspektion.",
        submit: "Preis schätzen",
        chips: [
          { label: "Platter Reifen", example: "Hinterreifen ist platt, Schlauch wechseln" },
          { label: "Bremsen & Schaltung", example: "Bremsen schleifen und die Schaltung springt" },
          { label: "Große E-Bike Inspektion", example: "Ich brauche eine große E-Bike Inspektion komplett" },
          { label: "Achter im Rad", example: "Achter im Vorderrad, Laufrad eiert" },
          { label: "Altes Rennrad / Klassiker", example: "Mein altes 70er-Rennrad braucht eine große Inspektion" }
        ],
        emptyStrong: "Sofortige Ersteinschätzung",
        emptyText:
          "Tippe dein Anliegen links ein oder wähle ein Beispiel aus und klicke auf „Preis schätzen“. Du bekommst direkt einen klaren Richtwert und kannst deine Anfrage unverbindlich per WhatsApp an uns senden.",
        needInputStrong: "Bitte beschreib kurz, was an deinem Fahrrad los ist.",
        needInputText:
          "Zum Beispiel: „Hinterreifen platt“, „Bremsen schleifen“ oder „Große E-Bike Inspektion“.",
        resultEyebrow: "Unverbindliche Ersteinschätzung",
        estimatePrefix: "Richtwert: ab",
        customHeadline: "Kurzer Foto-Check empfohlen",
        customTitle: "Individuelle Einschätzung vorab",
        customSub:
          "Schick uns einfach deine Beschreibung + 1 Foto per WhatsApp – wir nennen dir direkt einen fairen Festpreis.",
        disclaimer:
          "Alle Preise inkl. MwSt., zzgl. benötigtem Material. Den genauen Festpreis nennen wir dir vorab – per Foto oder direkt in der Werkstatt.",
        sendWa: "Beschreibung per WhatsApp senden"
      },
      gallery: {
        eyebrow: "VORHER & NACHHER",
        title: "Von 70er-Klassiker bis modernes E-Bike",
        lead:
          "Echte Werkstatt-Ergebnisse aus Berlin-Reinickendorf. Klicke auf ein Bild, um die Details groß anzuschauen.",
        zoom: "Vergrößern",
        cards: [
          {
            title: "70er-Stahl-Rennrad wieder fit",
            meta: "Große Inspektion (ab 89 €) & Laufrad zentriert"
          },
          {
            title: "Platten & Bremse in Minuten gelöst",
            meta: "Schlauchwechsel ab 18 € · Bremsen & Schaltung ab 25 €"
          },
          {
            title: "Modernes E-Bike wieder topfit",
            meta: "E-Bike Check ab 39 € · Große E-Bike Inspektion ab 150 €"
          }
        ],
        ctaText: "Dein Fahrrad soll auch wieder so sauber laufen? Schick uns einfach ein Foto!",
        ctaBtn: "Foto per WhatsApp schicken",
        prev: "← Zurück",
        next: "Weiter →"
      },
      klassiker: {
        eyebrow: "Klassiker",
        title: "Ein Herz für alte Räder",
        lead:
          "Stahlrahmen, Hollandrad oder Rennrad aus den 70ern: Auch Oldtimer und Vintage-Räder machen wir mit viel Sorgfalt wieder fahrbereit – ohne dir unnötig ein neues Rad aufzuschwatzen.",
        bullets: [
          "Stahlrahmen, Hollandräder & 70er/80er-Rennräder",
          "Ehrliche Einschätzung, was sich wirklich lohnt",
          "Passende Ersatzteile, Züge, Lager & saubere Justierung"
        ],
        cta: "Klassiker anfragen"
      },
      hausbesuch: {
        eyebrow: "Hausbesuch",
        title: "Kein Weg in die Werkstatt? Wir kommen zu dir nach Hause",
        text:
          "Dein E-Bike ist zu schwer zum Schieben, dein Reifen komplett platt oder du hast mehrere Räder im Hof? Nach Vereinbarung kommen wir direkt zu dir in Berlin-Reinickendorf und Umgebung.",
        tags: ["Hausbesuche nach Vereinbarung", "Ideal für E-Bikes & Familienräder"],
        ctaWa: "Hausbesuch per WhatsApp anfragen"
      },
      ablauf: {
        eyebrow: "So einfach geht's",
        title: "In 3 Schritten zurück aufs Rad",
        lead:
          "Unkompliziert, direkt und ohne Papierkram – genau so, wie eine Kiez-Werkstatt sein sollte.",
        steps: [
          {
            title: "Foto per WhatsApp schicken",
            text: "Schick uns kurz ein Foto oder eine Beschreibung deines Problems – oder komm einfach ohne Termin in der Werkstatt vorbei."
          },
          {
            title: "Klare Preisansage vorab",
            text: "Wir sagen dir vor Beginn genau, was gemacht werden muss und was es kostet. Transparente Festpreise, keine bösen Überraschungen."
          },
          {
            title: "Rad repariert abholen",
            text: "Viele Reparaturen sind oft noch am selben Tag fertig. Wir melden uns, sobald dein Fahrrad abholbereit ist."
          }
        ]
      },
      contact: {
        eyebrow: "Standort & Öffnungszeiten",
        title: "Komm vorbei oder schreib uns direkt",
        lead:
          "Du findest uns in Berlin-Reinickendorf. Ohne Termin während der Öffnungszeiten – oder nach Vereinbarung direkt bei dir zu Hause.",
        addressHeading: "Werkstatt-Adresse",
        hoursHeading: "Öffnungszeiten",
        days: ["Di–Fr", "Sa", "So–Mo"],
        closed: "geschlossen",
        homeVisitNote: "Hausbesuche nach Vereinbarung",
        directHeading: "Direkter Kontakt",
        waWrite: "WhatsApp schreiben",
        openMaps: "In Google Maps öffnen"
      },
      footer: {
        desc:
          "Deine Fahrradwerkstatt in Berlin-Reinickendorf. Schnelle, ehrliche Reparaturen für Cityräder, Rennräder, Klassiker und E-Bikes.",
        navHeading: "Navigation",
        contactHeading: "Kontakt",
        hoursLine: "Di–Fr 10:00–18:00 · Sa 10:00–14:00",
        imprint: "Impressum",
        privacy: "Datenschutz"
      },
      faq: {
        eyebrow: "Häufige Fragen",
        title: "Kurz & ehrlich beantwortet",
        items: [
          {
            q: "Brauche ich einen Termin für eine Reparatur?",
            a: "Nein – komm während unserer Öffnungszeiten (Di–Fr 10:00–18:00, Sa 10:00–14:00) einfach ohne Termin in der Hechelstraße 37 vorbei. Wenn du möchtest, schick uns vorab kurz ein Foto per WhatsApp."
          },
          {
            q: "Wie lange dauert eine Reparatur?",
            a: "Kleine Arbeiten wie Schlauch- oder Reifenwechsel erledigen wir meist in wenigen Minuten. Viele weitere Reparaturen sind oft noch am selben Tag abholbereit."
          },
          {
            q: "Repariert ihr alle Marken – auch E-Bikes und alte Klassiker?",
            a: "Ja! Wir reparieren Cityräder, Rennräder, E-Bikes aller gängigen Marken sowie alte Stahlrahmen, Hollandräder und Vintage-Rennräder aus den 70er/80er Jahren."
          },
          {
            q: "Wie funktioniert der Hausbesuch?",
            a: "Schreib uns kurz per WhatsApp oder ruf an – wir vereinbaren einen passenden Termin und reparieren dein Fahrrad direkt bei dir zu Hause, im Hof oder im Keller in Berlin-Reinickendorf und Umgebung."
          }
        ]
      }
    },

    en: {
      pageTitle: "Juans Bike Repair — Local Bike Shop in Berlin-Reinickendorf",
      nav: {
        services: "Services",
        prices: "Prices",
        beforeAfter: "Before & After",
        homeVisit: "Home Visits",
        contact: "Contact",
        costCheck: "Price Check",
        whatsapp: "WhatsApp",
        backHome: "← Back to Homepage",
        moreLanguages: "All 130+ Languages (Google)",
        chooseAny: "Choose any language:"
      },
      hero: {
        locationPrefix: "Your neighborhood bike shop in",
        titleMain: "Fast & fair bicycle repair",
        titleAccent: "in your neighborhood",
        subtitle:
          "We repair city bikes, road bikes, and e-bikes — without long wait times. Send us a photo and we'll tell you what it costs.",
        homeVisitLink: "Home visits available: We come straight to your home",
        ctaWa: "Ask on WhatsApp",
        ctaCall: "Call now",
        walkIn: "Walk in without an appointment"
      },
      promises: [
        "Often ready the same day",
        "Transparent fixed prices",
        "All brands & e-bikes"
      ],
      services: {
        eyebrow: "Services & Prices",
        title: "Clear fixed prices with no surprises",
        lead:
          "Whether it's a quick flat-tire fix, tuned brakes, or a full e-bike service — you always know the cost up front.",
        fromPrefix: "from",
        taxNote: "incl. VAT, excl. parts",
        standardNote: "Standard bikes (no motor) · incl. VAT, excl. parts",
        footnoteStrong: "All prices include VAT, excluding parts.",
        footnoteRest:
          "We always agree on larger repairs with you beforehand — guaranteed no hidden costs.",
        footnoteBtn: "Start Price Check",
        items: {
          schlauch: {
            title: "Tube & Tire Replacement",
            desc: "Flat tire? We replace the tube or tire including rim and rim-tape inspection — including rear wheels with internal hub gears."
          },
          "bremsen-schaltung": {
            title: "Brake & Gear Tuning",
            desc: "Rubbing brakes or skipping gears? We precisely tune rim and disc brakes as well as derailleur and internal hub gears."
          },
          "kleine-inspektion": {
            title: "Small Inspection / Safety Check",
            desc: "Thorough safety check for daily commuting or season start: brakes, gears, lights, tire pressure, chain, and key bolts."
          },
          "grosse-inspektion": {
            badge: "Standard Bikes",
            title: "Full Complete Inspection",
            desc: "Complete all-round service for standard bikes without a motor: brakes & gears adjusted, drivetrain cleaned & oiled, bearings and wheels checked."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "E-Bike Check & Diagnostics",
            desc: "System and safety check for your e-bike: battery, motor, display, cables, brakes, and drivetrain — checked quickly and reliably."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike Complete",
            title: "Full E-Bike Inspection",
            desc: "Complete all-round service tailored to e-bikes: brakes & gears adjusted, drivetrain cleaned & lubricated, battery, motor, display & cables inspected, bearings & wear parts checked."
          },
          laufrad: {
            title: "Wheel Truing",
            desc: "Wobbly wheel or loose spokes? We true your wheel cleanly on the truing stand so it spins straight and smooth again."
          }
        }
      },
      costCheck: {
        eyebrow: "Price Check",
        title: "How much will your repair cost?",
        lead:
          "Briefly describe your bike issue — our Price Check immediately shows matching fixed prices. Then send your message on WhatsApp in one click.",
        label: "What's going on with your bike?",
        placeholder:
          "For example: Rear tire is flat and rear brake is rubbing. Or: I need a full e-bike inspection.",
        submit: "Estimate price",
        chips: [
          { label: "Flat tire", example: "Rear tire is flat, replace tube" },
          { label: "Brakes & gears", example: "Brakes rubbing and gears skipping" },
          { label: "Full E-Bike Inspection", example: "I need a full e-bike inspection" },
          { label: "Wobbly wheel", example: "Front wheel wobble, true wheel" },
          { label: "Vintage road bike", example: "My vintage 70s road bike needs a full inspection" }
        ],
        emptyStrong: "Instant initial estimate",
        emptyText:
          "Type your issue on the left or pick an example and click 'Estimate price'. You'll get a clear estimate right away and can send it on WhatsApp.",
        needInputStrong: "Please briefly describe what's wrong with your bike.",
        needInputText:
          "For example: 'Flat rear tire', 'Brakes rubbing', or 'Full e-bike inspection'.",
        resultEyebrow: "Non-binding initial estimate",
        estimatePrefix: "Estimate: from",
        customHeadline: "Quick photo check recommended",
        customTitle: "Personal upfront quote",
        customSub:
          "Send us your description + 1 photo on WhatsApp — we'll give you a fair fixed price right away.",
        disclaimer:
          "All prices incl. VAT, excl. parts needed. We confirm your exact fixed price before starting — via photo or in the shop.",
        sendWa: "Send description on WhatsApp"
      },
      gallery: {
        eyebrow: "BEFORE & AFTER",
        title: "From 70s classics to modern e-bikes",
        lead:
          "Real workshop transformations from Berlin-Reinickendorf. Click any photo to view details up close.",
        zoom: "Zoom",
        cards: [
          {
            title: "70s steel road bike restored",
            meta: "Full Inspection (from €89) & Wheel Truing"
          },
          {
            title: "Flat tire & brake fixed in minutes",
            meta: "Tube change from €18 · Brakes & gears from €25"
          },
          {
            title: "Modern e-bike back in top shape",
            meta: "E-Bike Check from €39 · Full E-Bike Inspection from €150"
          }
        ],
        ctaText: "Want your bike running smoothly again too? Just send us a photo!",
        ctaBtn: "Send photo on WhatsApp",
        prev: "← Previous",
        next: "Next →"
      },
      klassiker: {
        eyebrow: "Classics",
        title: "A heart for vintage bikes",
        lead:
          "Steel frames, Dutch bikes, or 1970s road bikes: we carefully restore classic and vintage bicycles so they're safe and fun to ride again — without pushing you to buy a new bike.",
        bullets: [
          "Steel frames, Dutch bikes & 70s/80s road bikes",
          "Honest advice on what's truly worth repairing",
          "Matching spare parts, cables, bearings & fine tuning"
        ],
        cta: "Ask about a vintage bike"
      },
      hausbesuch: {
        eyebrow: "Home Visit",
        title: "Can't make it to the shop? We come to you",
        text:
          "Is your e-bike too heavy to push, tire completely flat, or multiple bikes in the courtyard? By appointment, we repair right at your home in Berlin-Reinickendorf and nearby.",
        tags: ["Home visits by appointment", "Ideal for e-bikes & family bikes"],
        ctaWa: "Book a home visit on WhatsApp"
      },
      ablauf: {
        eyebrow: "How it works",
        title: "Back on your bike in 3 easy steps",
        lead:
          "Simple, direct, and no paperwork — just how a neighborhood bike workshop should be.",
        steps: [
          {
            title: "Send a photo on WhatsApp",
            text: "Send a quick photo or message describing the issue — or simply drop by the workshop without an appointment."
          },
          {
            title: "Clear upfront price",
            text: "Before we start, we tell you exactly what's needed and what it costs. Transparent fixed prices, no surprises."
          },
          {
            title: "Pick up your repaired bike",
            text: "Many repairs are ready the same day. We'll message you as soon as your bike is ready to roll."
          }
        ]
      },
      contact: {
        eyebrow: "Location & Hours",
        title: "Drop by or message us directly",
        lead:
          "Find us in Berlin-Reinickendorf. Walk in during opening hours without an appointment — or book a home visit.",
        addressHeading: "Workshop Address",
        hoursHeading: "Opening Hours",
        days: ["Tue–Fri", "Sat", "Sun–Mon"],
        closed: "closed",
        homeVisitNote: "Home visits by appointment",
        directHeading: "Direct Contact",
        waWrite: "Message on WhatsApp",
        openMaps: "Open in Google Maps"
      },
      footer: {
        desc:
          "Your local bicycle workshop in Berlin-Reinickendorf. Fast, honest repairs for city bikes, road bikes, classics, and e-bikes.",
        navHeading: "Navigation",
        contactHeading: "Contact",
        hoursLine: "Tue–Fri 10:00–18:00 · Sat 10:00–14:00",
        imprint: "Legal Notice",
        privacy: "Privacy Policy"
      },
      faq: {
        eyebrow: "FAQ",
        title: "Quick & honest answers",
        items: [
          {
            q: "Do I need an appointment for a repair?",
            a: "No — simply drop by Hechelstraße 37 without an appointment during opening hours (Tue–Fri 10:00–18:00, Sat 10:00–14:00), or send us a quick photo on WhatsApp beforehand."
          },
          {
            q: "How long does a repair take?",
            a: "Quick jobs like tube or tire changes are usually done in just a few minutes. Many other repairs are often ready to pick up the same day."
          },
          {
            q: "Do you repair all brands — including e-bikes and vintage bikes?",
            a: "Yes! We repair city bikes, road bikes, e-bikes of all major brands, as well as classic steel frames, Dutch bikes, and 70s/80s vintage road bikes."
          },
          {
            q: "How do home visits work?",
            a: "Message us on WhatsApp or call us — we'll agree on a convenient time and repair your bike right at your home, courtyard, or cellar in Berlin-Reinickendorf and nearby."
          }
        ]
      }
    },

    es: {
      pageTitle: "Juans Bike Repair — Taller de bicicletas en Berlin-Reinickendorf",
      nav: {
        services: "Servicios",
        prices: "Precios",
        beforeAfter: "Antes y Después",
        homeVisit: "A domicilio",
        contact: "Contacto",
        costCheck: "Calcular precio",
        whatsapp: "WhatsApp",
        backHome: "← Volver al inicio",
        moreLanguages: "Los 130+ idiomas (Google)",
        chooseAny: "Elige cualquier idioma:"
      },
      hero: {
        locationPrefix: "Tu taller de bicicletas en",
        titleMain: "Reparación rápida y justa",
        titleAccent: "en tu barrio",
        subtitle:
          "Reparamos bicicletas urbanas, de carretera y e-bikes — sin largas esperas. Envíanos una foto y te decimos cuánto cuesta.",
        homeVisitLink: "También a domicilio: Vamos directamente a tu casa",
        ctaWa: "Consultar por WhatsApp",
        ctaCall: "Llamar ahora",
        walkIn: "Ven sin cita previa"
      },
      promises: [
        "A menudo lista el mismo día",
        "Precios fijos transparentes",
        "Todas las marcas y e-bikes"
      ],
      services: {
        eyebrow: "Servicios y Precios",
        title: "Precios fijos claros sin sorpresas",
        lead:
          "Ya sea un cambio rápido de cámara, ajuste de frenos o una revisión completa de e-bike, siempre sabrás el precio de antemano.",
        fromPrefix: "desde",
        taxNote: "IVA incl., sin repuestos",
        standardNote: "Bicis estándar sin motor · IVA incl., sin repuestos",
        footnoteStrong: "Todos los precios incluyen IVA, sin repuestos.",
        footnoteRest:
          "Siempre acordamos contigo las reparaciones mayores antes de empezar — sin costes ocultos.",
        footnoteBtn: "Calcular precio",
        items: {
          schlauch: {
            title: "Cambio de cámara y cubierta",
            desc: "¿Pinchazo? Cambiamos la cámara o cubierta revisando llanta y fondo de llanta, incluso en rueda trasera con cambios internos."
          },
          "bremsen-schaltung": {
            title: "Ajuste de frenos y cambios",
            desc: "¿Frenos que rozan o cambios que saltan? Ajustamos frenos de zapata y disco, así como cambios de cadena y buje."
          },
          "kleine-inspektion": {
            title: "Revisión pequeña / Seguridad",
            desc: "Revisión rápida para el día a día: frenos, cambios, luces, presión de ruedas, cadena y tornillería principal."
          },
          "grosse-inspektion": {
            badge: "Bicis estándar",
            title: "Revisión completa",
            desc: "Servicio integral para bicicletas sin motor: ajuste de frenos y cambios, limpieza y engrase de transmisión, rodamientos y ruedas."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "Chequeo y diagnóstico E-Bike",
            desc: "Comprobación de batería, motor, pantalla, cables, frenos y transmisión para tu bicicleta eléctrica."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike Completa",
            title: "Revisión grande de E-Bike",
            desc: "Servicio integral especial para e-bikes: ajuste de frenos y cambios, limpieza y lubricación de transmisión, revisión de batería, motor, pantalla, cables y piezas de desgaste."
          },
          laufrad: {
            title: "Centrado de rueda",
            desc: "¿Rueda descentrada o radios flojos? Centramos tu rueda con precisión para que vuelva a girar recta y suave."
          }
        }
      },
      costCheck: {
        eyebrow: "Calculadora rápida",
        title: "¿Cuánto cuesta aproximadamente tu reparación?",
        lead:
          "Describe brevemente el problema de tu bici — te mostramos al instante los precios fijos orientativos y puedes enviarlo por WhatsApp en un clic.",
        label: "¿Qué le pasa a tu bicicleta?",
        placeholder:
          "Por ejemplo: Rueda trasera pinchada y el freno roza. O: Necesito una revisión grande de e-bike.",
        submit: "Estimar precio",
        chips: [
          { label: "Rueda pinchada", example: "Rueda trasera pinchada, cambiar cámara" },
          { label: "Frenos y cambios", example: "Los frenos rozan y los cambios saltan" },
          { label: "Revisión grande E-Bike", example: "Necesito una revisión grande completa de e-bike" },
          { label: "Rueda descentrada", example: "Rueda delantera descentrada, radios flojos" },
          { label: "Bici clásica / vintage", example: "Mi bici clásica de los 70 necesita revisión completa" }
        ],
        emptyStrong: "Estimación inmediata",
        emptyText:
          "Escribe el problema a la izquierda o elige un ejemplo y pulsa «Estimar precio». Verás un precio orientativo y podrás enviarlo por WhatsApp.",
        needInputStrong: "Por favor, describe brevemente qué le pasa a tu bicicleta.",
        needInputText:
          "Por ejemplo: «Rueda pinchada», «Frenos rozan» o «Revisión grande de e-bike».",
        resultEyebrow: "Estimación orientativa sin compromiso",
        estimatePrefix: "Estimación: desde",
        customHeadline: "Recomendamos revisión rápida por foto",
        customTitle: "Presupuesto personalizado previo",
        customSub:
          "Envíanos tu descripción + 1 foto por WhatsApp y te daremos un precio fijo justo al instante.",
        disclaimer:
          "Precios con IVA incluido, sin repuestos. Confirmamos el precio exacto antes de empezar.",
        sendWa: "Enviar descripción por WhatsApp"
      },
      gallery: {
        eyebrow: "ANTES Y DESPUÉS",
        title: "De clásicas de los 70 a e-bikes modernas",
        lead:
          "Resultados reales de nuestro taller en Berlin-Reinickendorf. Haz clic en cualquier imagen para ampliarla.",
        zoom: "Ampliar",
        cards: [
          {
            title: "Bici de acero de los 70 lista de nuevo",
            meta: "Revisión completa (desde 89 €) y rueda centrada"
          },
          {
            title: "Pinchazo y freno resueltos en minutos",
            meta: "Cambio de cámara desde 18 € · Frenos y cambios desde 25 €"
          },
          {
            title: "E-bike moderna a punto",
            meta: "Chequeo E-Bike desde 39 € · Revisión grande E-Bike desde 150 €"
          }
        ],
        ctaText: "¿Quieres que tu bicicleta vuelva a rodar perfecta? ¡Envíanos una foto!",
        ctaBtn: "Enviar foto por WhatsApp",
        prev: "← Anterior",
        next: "Siguiente →"
      },
      klassiker: {
        eyebrow: "Clásicas",
        title: "Pasión por las bicicletas clásicas",
        lead:
          "Cuadros de acero, bicis holandesas o de carretera de los 70: devolvemos a la vida bicicletas vintage con todo cuidado, sin intentar venderte una nueva.",
        bullets: [
          "Cuadros de acero, bicis holandesas y de los 70/80",
          "Consejo honesto sobre lo que realmente merece la pena",
          "Repuestos adecuados, cables, rodamientos y ajuste fino"
        ],
        cta: "Consultar por bici clásica"
      },
      hausbesuch: {
        eyebrow: "Servicio a domicilio",
        title: "¿No puedes venir al taller? Vamos a tu casa",
        text:
          "¿Tu e-bike pesa demasiado, tienes la rueda pinchada o varias bicis en el patio? Con cita previa reparamos directamente en tu domicilio en Berlin-Reinickendorf y alrededores.",
        tags: ["Visitas a domicilio con cita", "Ideal para e-bikes y familias"],
        ctaWa: "Pedir visita a domicilio por WhatsApp"
      },
      ablauf: {
        eyebrow: "Así de fácil",
        title: "De vuelta en tu bici en 3 pasos",
        lead:
          "Sencillo, directo y sin papeleo — como debe ser un taller de barrio.",
        steps: [
          {
            title: "Envía una foto por WhatsApp",
            text: "Envíanos una foto o cuéntanos el problema — o pásate directamente por el taller sin cita."
          },
          {
            title: "Precio claro por adelantado",
            text: "Antes de empezar te decimos exactamente qué hace falta y cuánto cuesta. Sin sorpresas."
          },
          {
            title: "Recoge tu bici reparada",
            text: "Muchas reparaciones están listas el mismo día. Te avisamos en cuanto puedas recogerla."
          }
        ]
      },
      contact: {
        eyebrow: "Ubicación y Horario",
        title: "Pásate o escríbenos directamente",
        lead:
          "Nos encuentras en Berlin-Reinickendorf. Ven sin cita en nuestro horario o pide una visita a domicilio.",
        addressHeading: "Dirección del taller",
        hoursHeading: "Horario",
        days: ["Mar–Vie", "Sáb", "Dom–Lun"],
        closed: "cerrado",
        homeVisitNote: "Visitas a domicilio con cita previa",
        directHeading: "Contacto directo",
        waWrite: "Escribir por WhatsApp",
        openMaps: "Abrir en Google Maps"
      },
      footer: {
        desc:
          "Tu taller de bicicletas en Berlin-Reinickendorf. Reparaciones rápidas y honestas para bicis urbanas, de carretera, clásicas y e-bikes.",
        navHeading: "Navegación",
        contactHeading: "Contacto",
        hoursLine: "Mar–Vie 10:00–18:00 · Sáb 10:00–14:00",
        imprint: "Aviso legal",
        privacy: "Privacidad"
      },
      faq: {
        eyebrow: "Preguntas frecuentes",
        title: "Respuestas claras y rápidas",
        items: [
          {
            q: "¿Necesito cita previa para una reparación?",
            a: "No — ven sin cita a Hechelstraße 37 en nuestro horario (Mar–Vie 10:00–18:00, Sáb 10:00–14:00) o envíanos una foto por WhatsApp antes."
          },
          {
            q: "¿Cuánto tarda una reparación?",
            a: "Arreglos rápidos como pinchazos suelen estar listos en minutos, y muchas reparaciones el mismo día."
          },
          {
            q: "¿Reparáis todas las marcas, e-bikes y bicis clásicas?",
            a: "¡Sí! Bicicletas urbanas, de carretera, e-bikes de todas las marcas y bicicletas vintage de acero de los años 70 y 80."
          },
          {
            q: "¿Cómo funciona el servicio a domicilio?",
            a: "Escríbenos por WhatsApp o llámanos: acordamos una hora y reparamos tu bici directamente en tu casa, patio o sótano en Berlin-Reinickendorf."
          }
        ]
      }
    },

    tr: {
      pageTitle: "Juans Bike Repair — Berlin-Reinickendorf Bisiklet Tamir Atölyesi",
      nav: {
        services: "Hizmetler",
        prices: "Fiyatlar",
        beforeAfter: "Öncesi & Sonrası",
        homeVisit: "Evde Tamir",
        contact: "İletişim",
        costCheck: "Fiyat Hesapla",
        whatsapp: "WhatsApp",
        backHome: "← Ana sayfaya dön",
        moreLanguages: "Tüm 130+ Dil (Google)",
        chooseAny: "Başka bir dil seçin:"
      },
      hero: {
        locationPrefix: "Mahallenizdeki bisiklet atölyesi:",
        titleMain: "Hızlı ve adil bisiklet tamiri",
        titleAccent: "mahallende",
        subtitle:
          "Şehir bisikletleri, yol bisikletleri ve e-bisikletleri uzun bekleme süreleri olmadan tamir ediyoruz. Fotoğraf gönderin, fiyatını hemen söyleyelim.",
        homeVisitLink: "Evde tamir hizmeti: Adresinize de geliyoruz",
        ctaWa: "WhatsApp'tan sor",
        ctaCall: "Hemen ara",
        walkIn: "Randevusuz gelin"
      },
      promises: [
        "Çoğunlukla aynı gün teslim",
        "Şeffaf sabit fiyatlar",
        "Tüm markalar ve e-bisikletler"
      ],
      services: {
        eyebrow: "Hizmetler ve Fiyatlar",
        title: "Sürprizsiz, net sabit fiyatlar",
        lead:
          "Hızlı lastik değişimi, fren ayarı veya kapsamlı e-bisiklet bakımı — maliyeti her zaman önceden bilirsiniz.",
        fromPrefix: "başlayan",
        taxNote: "KDV dahil, parça hariç",
        standardNote: "Motorsuz standart bisikletler · KDV dahil, parça hariç",
        footnoteStrong: "Tüm fiyatlara KDV dahildir, yedek parça hariçtir.",
        footnoteRest:
          "Büyük tamirleri her zaman önceden sizinle konuşuruz — gizli ücret yok.",
        footnoteBtn: "Fiyat Hesapla",
        items: {
          schlauch: {
            title: "İç Lastik & Dış Lastik Değişimi",
            desc: "Lastik mi patladı? Jant ve jant şeridi kontrolü dahil iç veya dış lastiği değiştiriyoruz."
          },
          "bremsen-schaltung": {
            title: "Fren & Vites Ayarı",
            desc: "Sürten frenler veya atlayan vitesler mi? V-fren, disk fren ve tüm vites sistemlerini hassasça ayarlıyoruz."
          },
          "kleine-inspektion": {
            title: "Küçük Bakım / Güvenlik Kontrolü",
            desc: "Günlük kullanım için hızlı kontrol: frenler, vites, aydınlatma, lastik basıncı, zincir ve tüm vidalar."
          },
          "grosse-inspektion": {
            badge: "Standart Bisiklet",
            title: "Kapsamlı Tam Bakım",
            desc: "Motorsuz bisikletler için tam bakım: fren ve vites ayarı, aktarma organı temizliği ve yağlama, rulman ve jant kontrolü."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "E-Bike Kontrol & Arıza Tespiti",
            desc: "Batarya, motor, ekran, kablolar, frenler ve aktarma sistemi için hızlı ve güvenilir kontrol."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike Komple",
            title: "Büyük E-Bike Bakımı",
            desc: "E-bisikletlere özel tam bakım: fren & vites ayarı, aktarma temizliği & yağlama, batarya, motor, ekran & kablo kontrolü."
          },
          laufrad: {
            title: "Jant Akort Ayarı",
            desc: "Jantta yalpa veya gevşek teller mi var? Tekerleğinizi akort sehpasında kusursuz hizalıyoruz."
          }
        }
      },
      costCheck: {
        eyebrow: "Fiyat Hesaplayıcı",
        title: "Tamir yaklaşık ne kadar tutar?",
        lead:
          "Sorunu kısaca yazın — uygun sabit fiyatları anında görün ve tek tıkla WhatsApp'tan gönderin.",
        label: "Bisikletinizdeki sorun nedir?",
        placeholder:
          "Örneğin: Arka lastik patlak ve fren sürtüyor. Veya: Büyük e-bike bakımı istiyorum.",
        submit: "Fiyat tahmini al",
        chips: [
          { label: "Patlak lastik", example: "Arka lastik patlak, iç lastik değişimi" },
          { label: "Fren & vites", example: "Fren sürtüyor ve vites atlıyor" },
          { label: "Büyük E-Bike Bakımı", example: "Büyük e-bike bakımı yaptırmak istiyorum" },
          { label: "Jant akordu", example: "Ön tekerlek yalpalıyor, jant akort" },
          { label: "Klasik bisiklet", example: "Eski klasik bisikletim için tam bakım" }
        ],
        emptyStrong: "Anında ön tahmin",
        emptyText:
          "Soldaki kutuya sorunu yazın veya bir örnek seçip 'Fiyat tahmini al' butonuna tıklayın.",
        needInputStrong: "Lütfen bisikletinizdeki sorunu kısaca yazın.",
        needInputText: "Örneğin: 'Lastik patlak', 'Fren ayarı' veya 'Büyük e-bike bakımı'.",
        resultEyebrow: "Bağlayıcı olmayan ön tahmin",
        estimatePrefix: "Tahmini: en az",
        customHeadline: "Hızlı fotoğraf kontrolü önerilir",
        customTitle: "Önceden net fiyat teklifi",
        customSub:
          "WhatsApp'tan kısa açıklama + 1 fotoğraf gönderin, size hemen adil sabit fiyat verelim.",
        disclaimer:
          "Tüm fiyatlara KDV dahildir, parça hariçtir. Kesin fiyatı başlamadan önce onaylarız.",
        sendWa: "WhatsApp ile gönder"
      },
      gallery: {
        eyebrow: "ÖNCESİ & SONRASI",
        title: "70'ler klasiklerinden modern e-bisikletlere",
        lead: "Berlin-Reinickendorf atölyemizden örnekler. Büyütmek için fotoğrafa tıklayın.",
        zoom: "Büyüt",
        cards: [
          { title: "70'ler çelik yol bisikleti yenilendi", meta: "Tam Bakım (89 €+) & Jant Akordu" },
          { title: "Patlak & fren dakikalar içinde çözüldü", meta: "Lastik 18 €+ · Fren & Vites 25 €+" },
          { title: "Modern e-bike yeniden formunda", meta: "E-Bike Kontrol 39 €+ · Büyük E-Bike Bakımı 150 €+" }
        ],
        ctaText: "Bisikletiniz yeniden sorunsuz aksın mı? Bize bir fotoğraf gönderin!",
        ctaBtn: "WhatsApp'tan fotoğraf gönder",
        prev: "← Geri",
        next: "İleri →"
      },
      klassiker: {
        eyebrow: "Klasikler",
        title: "Eski bisikletlere ayrı özen",
        lead:
          "Çelik kadro, Hollanda bisikleti veya 70'ler yol bisikleti: Eski ve vintage bisikletleri özenle yeniden yola hazırlıyoruz.",
        bullets: [
          "Çelik kadro, Hollanda ve 70/80'ler yol bisikletleri",
          "Neyin tamire değeceği konusunda dürüst değerlendirme",
          "Uygun yedek parça, kablo, rulman ve hassas ayar"
        ],
        cta: "Klasik bisiklet için sor"
      },
      hausbesuch: {
        eyebrow: "Evde Tamir",
        title: "Atölyeye gelemiyor musunuz? Biz size gelelim",
        text:
          "E-bisikletiniz ağır mı, lastiğiniz mi patladı? Randevuyla Berlin-Reinickendorf ve çevresinde doğrudan evinize geliyoruz.",
        tags: ["Randevu ile evde tamir", "E-bisikletler ve aileler için ideal"],
        ctaWa: "WhatsApp'tan evde tamir iste"
      },
      ablauf: {
        eyebrow: "Nasıl çalışır?",
        title: "3 adımda yeniden yollarda",
        lead: "Hızlı, doğrudan ve zahmetsiz — gerçek bir mahalle atölyesi gibi.",
        steps: [
          { title: "WhatsApp'tan fotoğraf gönder", text: "Sorunun fotoğrafını gönderin veya randevusuz atölyemize uğrayın." },
          { title: "Önceden net fiyat", text: "Başlamadan önce ne gerektiğini ve maliyetini net söylüyoruz." },
          { title: "Bisikletini teslim al", text: "Çoğu tamir aynı gün biter. Hazır olunca hemen haber veririz." }
        ]
      },
      contact: {
        eyebrow: "Konum & Saatler",
        title: "Uğrayın veya doğrudan yazın",
        lead: "Berlin-Reinickendorf'dayız. Çalışma saatlerinde randevusuz gelin veya evde tamir randevusu alın.",
        addressHeading: "Atölye Adresi",
        hoursHeading: "Çalışma Saatleri",
        days: ["Sal–Cum", "Cmt", "Paz–Pzt"],
        closed: "kapalı",
        homeVisitNote: "Randevu ile evde tamir",
        directHeading: "Doğrudan İletişim",
        waWrite: "WhatsApp'tan yaz",
        openMaps: "Google Haritalar'da aç"
      },
      footer: {
        desc: "Berlin-Reinickendorf'daki bisiklet atölyeniz. Şehir, yol, klasik ve e-bisikletler için hızlı ve dürüst tamir.",
        navHeading: "Menü",
        contactHeading: "İletişim",
        hoursLine: "Sal–Cum 10:00–18:00 · Cmt 10:00–14:00",
        imprint: "Künye (Impressum)",
        privacy: "Gizlilik"
      },
      faq: {
        eyebrow: "Sık Sorulan Sorular",
        title: "Kısa ve net yanıtlar",
        items: [
          { q: "Tamir için randevu gerekli mi?", a: "Hayır — çalışma saatlerimizde (Sal–Cum 10:00–18:00, Cmt 10:00–14:00) Hechelstraße 37'ye randevusuz gelebilirsiniz." },
          { q: "Tamir ne kadar sürer?", a: "Lastik değişimi gibi küçük işlemler genelde birkaç dakikada, pek çok tamir ise aynı gün biter." },
          { q: "Tüm markaları, e-bisikletleri ve klasikleri tamir ediyor musunuz?", a: "Evet! Şehir, yol, tüm e-bike markaları ve 70/80'ler klasik çelik kadrolu bisikletleri tamir ediyoruz." },
          { q: "Evde tamir nasıl işler?", a: "WhatsApp'tan yazın veya arayın — uygun bir saat belirleyip Berlin-Reinickendorf'ta doğrudan adresinize gelelim." }
        ]
      }
    },

    ar: {
      pageTitle: "Juans Bike Repair — ورشة تصليح دراجات في برلين راينيكندورف",
      nav: {
        services: "الخدمات",
        prices: "الأسعار",
        beforeAfter: "قبل وبعد",
        homeVisit: "زيارة منزلية",
        contact: "اتصل بنا",
        costCheck: "حاسبة التكلفة",
        whatsapp: "واتساب",
        backHome: "← العودة للرئيسية",
        moreLanguages: "أكثر من 130 لغة (Google)",
        chooseAny: "اختر أي لغة:"
      },
      hero: {
        locationPrefix: "ورشة الدراجات المحلية في",
        titleMain: "تصليح دراجات سريع وعادل",
        titleAccent: "في حيك",
        subtitle:
          "نصلح دراجات المدينة والطرق والدراجات الكهربائية بدون انتظار طويل. أرسل لنا صورة وسنخبرك بالتكلفة فوراً.",
        homeVisitLink: "متوفر أيضاً كزيارة منزلية: نأتي مباشرة إلى منزلك",
        ctaWa: "تواصل عبر واتساب",
        ctaCall: "اتصل الآن",
        walkIn: "تفضل بدون موعد"
      },
      promises: [
        "غالباً جاهزة في نفس اليوم",
        "أسعار ثابتة وشفافة",
        "جميع الماركات والدراجات الكهربائية"
      ],
      services: {
        eyebrow: "الخدمات والأسعار",
        title: "أسعار ثابتة وواضحة بدون مفاجآت",
        lead: "سواء تغيير إطار سريع أو ضبط فرامل أو صيانة شاملة للدراجة الكهربائية — ستعرف السعر مسبقاً دائماً.",
        fromPrefix: "ابتداءً من",
        taxNote: "شامل الضريبة، غير شامل قطع الغيار",
        standardNote: "للدراجات العادية بدون محرك · شامل الضريبة، غير شامل القطع",
        footnoteStrong: "جميع الأسعار تشمل ضريبة القيمة المضافة، ولا تشمل قطع الغيار.",
        footnoteRest: "نتفق معك دائماً على أي إصلاحات إضافية مسبقاً بدون تكاليف مخفية.",
        footnoteBtn: "ابدأ حساب التكلفة",
        items: {
          schlauch: {
            title: "تغيير الأنبوب والإطار",
            desc: "إطار مثقوب؟ نغير الأنبوب أو الإطار مع فحص الجنط وشريط الحماية."
          },
          "bremsen-schaltung": {
            title: "ضبط الفرامل والغيارات",
            desc: "فرامل تصدر صوتاً أو غيارات غير منتظمة؟ نضبط جميع أنواع الفرامل والغيارات بدقة."
          },
          "kleine-inspektion": {
            title: "فحص صغير / فحص أمان",
            desc: "فحص شامل للاستخدام اليومي: الفرامل، الغيارات، الإضاءة، ضغط الإطارات، السلسلة والبراغي."
          },
          "grosse-inspektion": {
            badge: "دراجات عادية",
            title: "صيانة شاملة كاملة",
            desc: "خدمة كاملة للدراجات بدون محرك: ضبط الفرامل والغيارات، تنظيف وتزييت السلسلة، فحص المحاور والعجلات."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "فحص وتشخيص الدراجة الكهربائية",
            desc: "فحص البطارية والمحرك والشاشة والكابلات والفرامل بدقة وموثوقية."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike شامل",
            title: "صيانة كبرى للدراجة الكهربائية",
            desc: "خدمة شاملة مخصصة للدراجات الكهربائية: ضبط الفرامل والغيارات، تنظيف وتزييت ناقل الحركة، فحص البطارية والمحرك والشاشة والكابلات."
          },
          laufrad: {
            title: "توزين العجلة (الجنط)",
            desc: "اعوجاج في العجلة أو أسلاك مرتخية؟ نقوم بتوزين العجلة بدقة لتدور بسلاسة."
          }
        }
      },
      costCheck: {
        eyebrow: "حاسبة التكلفة",
        title: "كم تبلغ تكلفة الإصلاح تقريباً؟",
        lead: "صف مشكلة دراجتك باختصار وسنعرض لك الأسعار المناسبة فوراً مع إمكانية الإرسال عبر واتساب.",
        label: "ما المشكلة في دراجتك؟",
        placeholder: "مثال: الإطار الخلفي مثقوب والفرامل تحتك. أو: أحتاج صيانة كبرى لدراجة كهربائية.",
        submit: "احسب السعر",
        chips: [
          { label: "إطار مثقوب", example: "Hinterreifen ist platt, Schlauch wechseln" },
          { label: "فرامل وغيارات", example: "Bremsen schleifen und Schaltung springt" },
          { label: "صيانة كبرى E-Bike", example: "Große E-Bike Inspektion komplett" },
          { label: "اعوجاج عجلة", example: "Achter im Vorderrad, Laufrad zentrieren" },
          { label: "دراجة كلاسيكية", example: "Altes 70er-Rennrad große Inspektion" }
        ],
        emptyStrong: "تقدير فوري مبدئي",
        emptyText: "اكتب المشكلة أو اختر مثالاً واضغط على «احسب السعر».",
        needInputStrong: "يرجى وصف المشكلة باختصار.",
        needInputText: "مثال: إطار مثقوب أو صيانة كبرى للدراجة الكهربائية.",
        resultEyebrow: "تقدير مبدئي غير ملزم",
        estimatePrefix: "التقدير: ابتداءً من",
        customHeadline: "ننصح بفحص سريع عبر صورة",
        customTitle: "تقدير سعر شخصي مسبق",
        customSub: "أرسل الوصف + صورة عبر واتساب وسنخبرك بالسعر العادل فوراً.",
        disclaimer: "الأسعار تشمل الضريبة ولا تشمل القطع. نؤكد السعر النهائي قبل البدء.",
        sendWa: "إرسال الوصف عبر واتساب"
      },
      gallery: {
        eyebrow: "قبل وبعد",
        title: "من الدراجات الكلاسيكية إلى الدراجات الكهربائية الحديثة",
        lead: "نتائج حقيقية من ورشتنا في برلين راينيكندورف. اضغط على أي صورة للتكبير.",
        zoom: "تكبير",
        cards: [
          { title: "تجديد دراجة سباق كلاسيكية من السبعينات", meta: "صيانة شاملة (ابتداءً من 89 €) وتوزين عجلة" },
          { title: "إصلاح ثقب وفرامل خلال دقائق", meta: "تغيير أنبوب من 18 € · فرامل وغيارات من 25 €" },
          { title: "دراجة كهربائية حديثة بحالة ممتازة", meta: "فحص E-Bike من 39 € · صيانة كبرى من 150 €" }
        ],
        ctaText: "هل تريد أن تعود دراجتك كالجديدة؟ أرسل لنا صورة الآن!",
        ctaBtn: "أرسل صورة عبر واتساب",
        prev: "← السابق",
        next: "التالي →"
      },
      klassiker: {
        eyebrow: "الكلاسيكيات",
        title: "شغف خاص بالدراجات القديمة",
        lead: "الهياكل الفولاذية والدراجات الهولندية ودراجات السبعينات: نعيد للدراجات الكلاسيكية حياتها بعناية وصدق.",
        bullets: [
          "دراجات فولاذية وهولندية وكلاسيكية من السبعينات والثمانينات",
          "تقييم صادق لما يستحق الإصلاح فعلاً",
          "قطع غيار مناسبة وضبط دقيق للكابلات والمحاور"
        ],
        cta: "استفسر عن دراجة كلاسيكية"
      },
      hausbesuch: {
        eyebrow: "زيارة منزلية",
        title: "لا تستطيع القدوم للورشة؟ نأتي إلى منزلك",
        text: "دراجتك الكهربائية ثقيلة أو إطارها مثقوب؟ نصلحها مباشرة عند منزلك في برلين راينيكندورف بموعد مسبق.",
        tags: ["زيارات منزلية بموعد", "مثالي للدراجات الكهربائية والعائلات"],
        ctaWa: "احجز زيارة منزلية عبر واتساب"
      },
      ablauf: {
        eyebrow: "بكل بساطة",
        title: "عد إلى دراجتك في 3 خطوات",
        lead: "بسيط، مباشر، وبدون تعقيدات.",
        steps: [
          { title: "أرسل صورة عبر واتساب", text: "أرسل صورة سريعة للمشكلة أو تفضل بزيارتنا بدون موعد." },
          { title: "سعر واضح مسبقاً", text: "نخبرك بالتكلفة الدقيقة قبل البدء بدون أي مفاجآت." },
          { title: "استلم دراجتك جاهزة", text: "معظم الإصلاحات تجهز في نفس اليوم وسنتواصل معك فور الانتهاء." }
        ]
      },
      contact: {
        eyebrow: "الموقع وساعات العمل",
        title: "تفضل بزيارتنا أو راسلنا مباشرة",
        lead: "موقعنا في برلين راينيكندورف — بدون موعد أثناء ساعات العمل أو بزيارة منزلية.",
        addressHeading: "عنوان الورشة",
        hoursHeading: "ساعات العمل",
        days: ["الثلاثاء–الجمعة", "السبت", "الأحد–الاثنين"],
        closed: "مغلق",
        homeVisitNote: "زيارات منزلية بموعد مسبق",
        directHeading: "التواصل المباشر",
        waWrite: "راسلنا على واتساب",
        openMaps: "فتح في خرائط جوجل"
      },
      footer: {
        desc: "ورشة الدراجات في برلين راينيكندورف — إصلاحات سريعة وأمينة لجميع أنواع الدراجات.",
        navHeading: "التنقل",
        contactHeading: "التواصل",
        hoursLine: "الثلاثاء–الجمعة 10:00–18:00 · السبت 10:00–14:00",
        imprint: "البيانات القانونية",
        privacy: "الخصوصية"
      },
      faq: {
        eyebrow: "الأسئلة الشائعة",
        title: "إجابات سريعة وواضحة",
        items: [
          { q: "هل أحتاج إلى موعد مسبق؟", a: "لا، يمكنك الحضور بدون موعد إلى Hechelstraße 37 خلال ساعات العمل أو إرسال صورة عبر واتساب." },
          { q: "كم يستغرق الإصلاح؟", a: "الأعمال السريعة مثل تغيير الإطار تستغرق دقائق، ومعظم الإصلاحات تجهز في نفس اليوم." },
          { q: "هل تصلحون جميع الماركات والدراجات الكهربائية والكلاسيكية؟", a: "نعم! نصلح جميع دراجات المدينة والطرق والدراجات الكهربائية والدراجات الكلاسيكية القديمة." },
          { q: "كيف تعمل الزيارة المنزلية؟", a: "راسلنا عبر واتساب أو اتصل بنا لنحدد موعداً مناسباً ونصلح دراجتك مباشرة في منزلك ببرلين راينيكندورف." }
        ]
      }
    },

    pl: {
      pageTitle: "Juans Bike Repair — Serwis rowerowy w Berlin-Reinickendorf",
      nav: {
        services: "Usługi",
        prices: "Cennik",
        beforeAfter: "Przed i Po",
        homeVisit: "Dojazd do domu",
        contact: "Kontakt",
        costCheck: "Wycena",
        whatsapp: "WhatsApp",
        backHome: "← Powrót na stronę główną",
        moreLanguages: "Wszystkie 130+ języków (Google)",
        chooseAny: "Wybierz dowolny język:"
      },
      hero: {
        locationPrefix: "Twój lokalny serwis rowerowy w",
        titleMain: "Szybka i uczciwa naprawa rowerów",
        titleAccent: "w Twojej okolicy",
        subtitle:
          "Naprawiamy rowery miejskie, szosowe i e-bike'i — bez długiego czekania. Wyślij nam zdjęcie, a od razu podamy cenę.",
        homeVisitLink: "Również z dojazdem: Przyjedziemy prosto do Ciebie",
        ctaWa: "Zapytaj na WhatsApp",
        ctaCall: "Zadzwoń teraz",
        walkIn: "Przyjdź bez umawiania"
      },
      promises: [
        "Często gotowe tego samego dnia",
        "Przejrzyste stałe ceny",
        "Wszystkie marki i e-bike'i"
      ],
      services: {
        eyebrow: "Usługi i Ceny",
        title: "Jasne stałe ceny bez niespodzianek",
        lead:
          "Szybka wymiana dętki, regulacja hamulców czy pełny przegląd e-bike'a — cenę znasz zawsze z góry.",
        fromPrefix: "od",
        taxNote: "z VAT, bez części",
        standardNote: "Rowery bez silnika · z VAT, bez części",
        footnoteStrong: "Wszystkie ceny zawierają VAT, bez części zamiennych.",
        footnoteRest: "Większe naprawy zawsze ustalamy wcześniej — zero ukrytych kosztów.",
        footnoteBtn: "Sprawdź wycenę",
        items: {
          schlauch: {
            title: "Wymiana dętki i opony",
            desc: "Przebita opona? Wymieniamy dętkę lub oponę ze sprawdzeniem obręczy i opaski."
          },
          "bremsen-schaltung": {
            title: "Regulacja hamulców i przerzutek",
            desc: "Ocierające hamulce lub przeskakujące biegi? Precyzyjnie regulujemy wszystkie hamulce i przerzutki."
          },
          "kleine-inspektion": {
            title: "Mały przegląd / Kontrola bezpieczeństwa",
            desc: "Szybki przegląd na co dzień: hamulce, przerzutki, oświetlenie, ciśnienie, łańcuch i śruby."
          },
          "grosse-inspektion": {
            badge: "Rowery standardowe",
            title: "Duży przegląd kompletny",
            desc: "Pełny serwis rowerów bez silnika: regulacja hamulców i biegów, czyszczenie napędu, łożyska i koła."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "Przegląd i diagnostyka E-Bike",
            desc: "Sprawdzenie akumulatora, silnika, wyświetlacza, kabli, hamulców i napędu."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike Kompletny",
            title: "Duży przegląd E-Bike",
            desc: "Kompleksowy serwis dla e-bike'ów: hamulce, przerzutki, czyszczenie i smarowanie napędu, kontrola akumulatora, silnika, ekranu i kabli."
          },
          laufrad: {
            title: "Centrowanie koła",
            desc: "Ósemka w kole lub luźne szprychy? Wycentrujemy koło, aby kręciło się idealnie prosto."
          }
        }
      },
      costCheck: {
        eyebrow: "Szybka wycena",
        title: "Ile mniej więcej kosztuje naprawa?",
        lead: "Opisz krótko problem — od razu pokażemy pasujące ceny i wyślesz zapytanie na WhatsApp jednym kliknięciem.",
        label: "Co dzieje się z Twoim rowerem?",
        placeholder: "Np. Przebita tylna opona i ociera hamulec. Lub: Potrzebuję dużego przeglądu e-bike.",
        submit: "Oszacuj cenę",
        chips: [
          { label: "Przebita opona", example: "Przebita tylna opona, wymiana dętki" },
          { label: "Hamulce i biegi", example: "Hamulce ocierają, przerzutki skaczą" },
          { label: "Duży przegląd E-Bike", example: "Potrzebuję dużego przeglądu e-bike" },
          { label: "Krzywe koło", example: "Ósemka w kole, centrowanie" },
          { label: "Klasyczny rower", example: "Stary rower szosowy wymaga dużego przeglądu" }
        ],
        emptyStrong: "Natychmiastowa wstępna wycena",
        emptyText: "Wpisz usterkę po lewej stronie lub wybierz przykład i kliknij «Oszacuj cenę».",
        needInputStrong: "Opisz krótko, co dzieje się z rowerem.",
        needInputText: "Np. «Przebita opona», «Hamulce» lub «Duży przegląd e-bike».",
        resultEyebrow: "Niewiążąca wstępna wycena",
        estimatePrefix: "Orientacyjnie: od",
        customHeadline: "Polecamy szybką wycenę ze zdjęcia",
        customTitle: "Indywidualna wycena z góry",
        customSub: "Wyślij opis + 1 zdjęcie na WhatsApp, a od razu podamy uczciwą stałą cenę.",
        disclaimer: "Ceny zawierają VAT, bez części. Dokładną cenę potwierdzamy przed naprawą.",
        sendWa: "Wyślij opis przez WhatsApp"
      },
      gallery: {
        eyebrow: "PRZED I PO",
        title: "Od klasyków z lat 70. po nowoczesne e-bike'i",
        lead: "Przykłady z naszego warsztatu w Berlin-Reinickendorf. Kliknij zdjęcie, aby powiększyć.",
        zoom: "Powiększ",
        cards: [
          { title: "Klasyczna stalowa szosa jak nowa", meta: "Duży przegląd (od 89 €) i centrowanie koła" },
          { title: "Dętka i hamulec w kilka minut", meta: "Wymiana dętki od 18 € · Hamulce i biegi od 25 €" },
          { title: "Nowoczesny e-bike w świetnej formie", meta: "Check E-Bike od 39 € · Duży przegląd E-Bike od 150 €" }
        ],
        ctaText: "Chcesz, aby Twój rower znów jeździł idealnie? Wyślij zdjęcie!",
        ctaBtn: "Wyślij zdjęcie na WhatsApp",
        prev: "← Poprzednie",
        next: "Następne →"
      },
      klassiker: {
        eyebrow: "Klasyki",
        title: "Serce do starszych rowerów",
        lead: "Stalowe ramy, holenderki czy szosówki z lat 70.: z pasją przywracamy klasyki do pełnej sprawności.",
        bullets: [
          "Ramy stalowe, rowery holenderskie i szosy z lat 70./80.",
          "Uczciwa ocena, co naprawdę warto naprawić",
          "Odpowiednie części, linki, łożyska i precyzyjna regulacja"
        ],
        cta: "Zapytaj o klasyczny rower"
      },
      hausbesuch: {
        eyebrow: "Dojazd do klienta",
        title: "Nie możesz przyjechać? Przyjedziemy do Ciebie",
        text: "Twój e-bike jest za ciężki lub masz przebitą oponę? Po umówieniu naprawiamy u Ciebie w Berlin-Reinickendorf i okolicy.",
        tags: ["Dojazd po wcześniejszym umówieniu", "Idealne dla e-bike'ów i rodzin"],
        ctaWa: "Umów wizytę domową przez WhatsApp"
      },
      ablauf: {
        eyebrow: "Jak to działa",
        title: "W 3 krokach z powrotem na rower",
        lead: "Prosto, bezpośrednio i bez zbędnych formalności.",
        steps: [
          { title: "Wyślij zdjęcie na WhatsApp", text: "Prześlij zdjęcie usterki lub po prostu wpadnij bez umawiania." },
          { title: "Jasna cena z góry", text: "Zanim zaczniemy, wiesz dokładnie, co trzeba zrobić i ile to kosztuje." },
          { title: "Odbierz sprawny rower", text: "Wiele napraw robimy tego samego dnia — damy znać, gdy będzie gotowy." }
        ]
      },
      contact: {
        eyebrow: "Lokalizacja i Godziny",
        title: "Wpadnij lub napisz bezpośrednio",
        lead: "Znajdziesz nas w Berlin-Reinickendorf — bez umawiania w godzinach otwarcia lub z dojazdem.",
        addressHeading: "Adres warsztatu",
        hoursHeading: "Godziny otwarcia",
        days: ["Wt–Pt", "Sob", "Nd–Pn"],
        closed: "zamknięte",
        homeVisitNote: "Wizyty domowe po umówieniu",
        directHeading: "Bezpośredni kontakt",
        waWrite: "Napisz na WhatsApp",
        openMaps: "Otwórz w Google Maps"
      },
      footer: {
        desc: "Twój serwis rowerowy w Berlin-Reinickendorf. Szybkie i uczciwe naprawy wszystkich rowerów.",
        navHeading: "Nawigacja",
        contactHeading: "Kontakt",
        hoursLine: "Wt–Pt 10:00–18:00 · Sob 10:00–14:00",
        imprint: "Nota prawna",
        privacy: "Prywatność"
      },
      faq: {
        eyebrow: "Częste pytania",
        title: "Krótko i konkretnie",
        items: [
          { q: "Czy muszę się wcześniej umawiać?", a: "Nie — wpadnij bez umawiania na Hechelstraße 37 w godzinach otwarcia lub wyślij zdjęcie na WhatsApp." },
          { q: "Ile trwa naprawa?", a: "Wymiana dętki zajmuje zwykle kilka minut, a wiele napraw jest gotowych tego samego dnia." },
          { q: "Czy naprawiacie wszystkie marki, e-bike'i i klasyki?", a: "Tak! Rowery miejskie, szosowe, e-bike'i wszystkich marek oraz klasyczne stalowe rowery vintage." },
          { q: "Jak działa wizyta domowa?", a: "Napisz na WhatsApp lub zadzwoń — umówimy termin i naprawimy rower u Ciebie w Berlin-Reinickendorf." }
        ]
      }
    },

    fr: {
      pageTitle: "Juans Bike Repair — Atelier vélo à Berlin-Reinickendorf",
      nav: {
        services: "Services",
        prices: "Tarifs",
        beforeAfter: "Avant & Après",
        homeVisit: "À domicile",
        contact: "Contact",
        costCheck: "Devis rapide",
        whatsapp: "WhatsApp",
        backHome: "← Retour à l'accueil",
        moreLanguages: "Les 130+ langues (Google)",
        chooseAny: "Choisir une autre langue :"
      },
      hero: {
        locationPrefix: "Votre atelier vélo de quartier à",
        titleMain: "Réparation vélo rapide & juste",
        titleAccent: "dans le quartier",
        subtitle:
          "Nous réparons vélos de ville, vélos de route et vélos électriques sans longue attente. Envoyez une photo, nous vous donnons le prix.",
        homeVisitLink: "Aussi à domicile : Nous venons directement chez vous",
        ctaWa: "Demander sur WhatsApp",
        ctaCall: "Appeler",
        walkIn: "Venez sans rendez-vous"
      },
      promises: [
        "Souvent prêt le jour même",
        "Tarifs fixes transparents",
        "Toutes marques & vélos électriques"
      ],
      services: {
        eyebrow: "Services & Tarifs",
        title: "Des tarifs fixes clairs, sans surprise",
        lead: "Crevaison rapide, réglage des freins ou révision complète e-bike — vous connaissez toujours le prix à l'avance.",
        fromPrefix: "dès",
        taxNote: "TTC, hors pièces",
        standardNote: "Vélos sans moteur · TTC, hors pièces",
        footnoteStrong: "Tous les tarifs incluent la TVA, hors pièces.",
        footnoteRest: "Nous validons toujours les réparations importantes avec vous avant de commencer.",
        footnoteBtn: "Estimer le prix",
        items: {
          schlauch: {
            title: "Changement chambre à air & pneu",
            desc: "Crevaison ? Remplacement avec contrôle de la jante et du fond de jante, y compris roue arrière à moyeu intégré."
          },
          "bremsen-schaltung": {
            title: "Réglage freins & vitesses",
            desc: "Freins qui frottent ou vitesses qui sautent ? Réglage précis des freins à patins, disques et dérailleurs."
          },
          "kleine-inspektion": {
            title: "Petite révision / Contrôle sécurité",
            desc: "Contrôle rapide : freins, vitesses, éclairage, pression des pneus, chaîne et serrages essentiels."
          },
          "grosse-inspektion": {
            badge: "Vélos classiques",
            title: "Grande révision complète",
            desc: "Entretien complet pour vélos sans moteur : freins, vitesses, nettoyage & lubrification transmission, roulements et roues."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "Contrôle & diagnostic E-Bike",
            desc: "Vérification batterie, moteur, écran, câbles, freins et transmission pour votre vélo électrique."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike Complet",
            title: "Grande révision E-Bike",
            desc: "Service complet dédié aux vélos électriques : réglage freins & vitesses, nettoyage & lubrification transmission, contrôle batterie, moteur, écran, câbles et pièces d'usure."
          },
          laufrad: {
            title: "Dévoilage de roue",
            desc: "Roue voilée ou rayons desserrés ? Nous dévoilons votre roue avec précision sur banc."
          }
        }
      },
      costCheck: {
        eyebrow: "Estimation rapide",
        title: "Combien coûte votre réparation ?",
        lead: "Décrivez brièvement le souci — voyez immédiatement les tarifs correspondants puis envoyez-nous le tout sur WhatsApp.",
        label: "Quel est le problème sur votre vélo ?",
        placeholder: "Ex. : Pneu arrière crevé et frein qui frotte. Ou : Grande révision e-bike.",
        submit: "Estimer le prix",
        chips: [
          { label: "Pneu crevé", example: "Pneu arrière crevé, changer la chambre à air" },
          { label: "Freins & vitesses", example: "Freins qui frottent et vitesses qui sautent" },
          { label: "Grande révision E-Bike", example: "Besoin d'une grande révision complète e-bike" },
          { label: "Roue voilée", example: "Roue avant voilée, dévoilage" },
          { label: "Vélo vintage", example: "Mon vélo vintage des années 70 a besoin d'une grande révision" }
        ],
        emptyStrong: "Estimation immédiate",
        emptyText: "Écrivez votre besoin à gauche ou choisissez un exemple, puis cliquez sur « Estimer le prix ».",
        needInputStrong: "Merci de décrire brièvement le problème.",
        needInputText: "Ex. : « Pneu crevé », « Freins » ou « Grande révision e-bike ».",
        resultEyebrow: "Estimation indicative sans engagement",
        estimatePrefix: "Estimation : dès",
        customHeadline: "Vérification rapide par photo conseillée",
        customTitle: "Devis personnalisé à l'avance",
        customSub: "Envoyez votre description + 1 photo sur WhatsApp pour un prix fixe juste immédiat.",
        disclaimer: "Prix TTC, hors pièces. Prix exact confirmé avant toute intervention.",
        sendWa: "Envoyer sur WhatsApp"
      },
      gallery: {
        eyebrow: "AVANT & APRÈS",
        title: "Des classiques des années 70 aux e-bikes modernes",
        lead: "Exemples de notre atelier à Berlin-Reinickendorf. Cliquez pour agrandir.",
        zoom: "Agrandir",
        cards: [
          { title: "Vélo acier années 70 remis à neuf", meta: "Grande révision (dès 89 €) & dévoilage" },
          { title: "Crevaison & frein réglés en minutes", meta: "Chambre à air dès 18 € · Freins & vitesses dès 25 €" },
          { title: "E-bike moderne en pleine forme", meta: "Contrôle E-Bike dès 39 € · Grande révision E-Bike dès 150 €" }
        ],
        ctaText: "Envie de retrouver un vélo impeccable ? Envoyez-nous une photo !",
        ctaBtn: "Envoyer une photo sur WhatsApp",
        prev: "← Précédent",
        next: "Suivant →"
      },
      klassiker: {
        eyebrow: "Classiques",
        title: "Un cœur pour les vélos anciens",
        lead: "Cadres acier, vélos hollandais ou courses des années 70 : nous remettons les vélos vintage en route avec soin.",
        bullets: [
          "Cadres acier, vélos hollandais & courses années 70/80",
          "Avis honnête sur ce qui vaut vraiment la peine",
          "Pièces adaptées, câbles, roulements & réglages fins"
        ],
        cta: "Demander pour un vélo classique"
      },
      hausbesuch: {
        eyebrow: "À domicile",
        title: "Impossible de venir ? Nous venons chez vous",
        text: "E-bike trop lourd ou pneu à plat ? Sur rendez-vous, nous réparons directement chez vous à Berlin-Reinickendorf.",
        tags: ["Intervention à domicile sur RDV", "Idéal pour e-bikes & familles"],
        ctaWa: "Réserver une visite sur WhatsApp"
      },
      ablauf: {
        eyebrow: "Comment ça marche",
        title: "De retour en selle en 3 étapes",
        lead: "Simple, direct et sans paperasse.",
        steps: [
          { title: "Envoyez une photo sur WhatsApp", text: "Montrez-nous le souci ou passez directement à l'atelier sans rendez-vous." },
          { title: "Prix clair à l'avance", text: "Nous vous indiquons le coût exact avant de commencer, sans surprise." },
          { title: "Récupérez votre vélo prêt", text: "Souvent prêt le jour même — nous vous prévenons dès qu'il est prêt." }
        ]
      },
      contact: {
        eyebrow: "Adresse & Horaires",
        title: "Passez nous voir ou écrivez-nous",
        lead: "Retrouvez-nous à Berlin-Reinickendorf — sans rendez-vous ou à domicile.",
        addressHeading: "Adresse de l'atelier",
        hoursHeading: "Horaires",
        days: ["Mar–Ven", "Sam", "Dim–Lun"],
        closed: "fermé",
        homeVisitNote: "Visites à domicile sur rendez-vous",
        directHeading: "Contact direct",
        waWrite: "Écrire sur WhatsApp",
        openMaps: "Ouvrir dans Google Maps"
      },
      footer: {
        desc: "Votre atelier vélo à Berlin-Reinickendorf. Réparations rapides et honnêtes pour tous types de vélos.",
        navHeading: "Navigation",
        contactHeading: "Contact",
        hoursLine: "Mar–Ven 10:00–18:00 · Sam 10:00–14:00",
        imprint: "Mentions légales",
        privacy: "Confidentialité"
      },
      faq: {
        eyebrow: "Questions fréquentes",
        title: "Réponses simples et directes",
        items: [
          { q: "Faut-il prendre rendez-vous ?", a: "Non — passez sans rendez-vous au Hechelstraße 37 pendant nos horaires d'ouverture ou envoyez une photo sur WhatsApp." },
          { q: "Combien de temps dure une réparation ?", a: "Une crevaison est réglée en quelques minutes et la plupart des réparations sont prêtes le jour même." },
          { q: "Réparez-vous toutes les marques, e-bikes et vélos anciens ?", a: "Oui ! Vélos de ville, route, e-bikes de toutes marques et vélos vintage en acier des années 70/80." },
          { q: "Comment fonctionne la visite à domicile ?", a: "Écrivez-nous sur WhatsApp ou appelez-nous : nous convenons d'un créneau et venons réparer directement chez vous à Berlin-Reinickendorf." }
        ]
      }
    },

    ru: {
      pageTitle: "Juans Bike Repair — Веломастерская в Berlin-Reinickendorf",
      nav: {
        services: "Услуги",
        prices: "Цены",
        beforeAfter: "До и После",
        homeVisit: "Выезд на дом",
        contact: "Контакты",
        costCheck: "Оценка цены",
        whatsapp: "WhatsApp",
        backHome: "← На главную",
        moreLanguages: "Все 130+ языков (Google)",
        chooseAny: "Выберите любой язык:"
      },
      hero: {
        locationPrefix: "Ваша веломастерская в районе",
        titleMain: "Быстрый и честный ремонт велосипедов",
        titleAccent: "рядом с домом",
        subtitle:
          "Ремонтируем городские, шоссейные велосипеды и электровелосипеды без долгих очередей. Пришлите фото — сразу назовём цену.",
        homeVisitLink: "Также выезд на дом: приедем прямо к вам",
        ctaWa: "Написать в WhatsApp",
        ctaCall: "Позвонить",
        walkIn: "Приходите без записи"
      },
      promises: [
        "Часто готово в тот же день",
        "Прозрачные фиксированные цены",
        "Все бренды и E-Bike"
      ],
      services: {
        eyebrow: "Услуги и цены",
        title: "Прозрачные цены без сюрпризов",
        lead: "Быстрая замена камеры, настройка тормозов или полное ТО электровелосипеда — стоимость известна заранее.",
        fromPrefix: "от",
        taxNote: "вкл. НДС, без запчастей",
        standardNote: "Обычные велосипеды без мотора · вкл. НДС, без запчастей",
        footnoteStrong: "Все цены включают НДС, без стоимости запчастей.",
        footnoteRest: "Крупный ремонт всегда согласовываем заранее — никаких скрытых доплат.",
        footnoteBtn: "Рассчитать цену",
        items: {
          schlauch: {
            title: "Замена камеры и покрышки",
            desc: "Прокол? Заменим камеру или покрышку с проверкой обода и ободной ленты."
          },
          "bremsen-schaltung": {
            title: "Настройка тормозов и передач",
            desc: "Скрипят тормоза или скачет цепь? Точно настроим ободные, дисковые тормоза и любые переключатели."
          },
          "kleine-inspektion": {
            title: "Малое ТО / Проверка безопасности",
            desc: "Быстрая проверка: тормоза, передачи, свет, давление в шинах, цепь и все крепления."
          },
          "grosse-inspektion": {
            badge: "Обычные велосипеды",
            title: "Большое полное ТО",
            desc: "Полный сервис для велосипедов без мотора: тормоза, передачи, чистка и смазка трансмиссии, подшипники и колёса."
          },
          "ebike-check": {
            badge: "E-Bike",
            title: "Проверка и диагностика E-Bike",
            desc: "Проверка аккумулятора, мотора, дисплея, кабелей, тормозов и привода."
          },
          "grosse-ebike-inspektion": {
            badge: "E-Bike Полное",
            title: "Большое ТО E-Bike",
            desc: "Полный сервис специально для электровелосипедов: тормоза и передачи, чистка и смазка привода, проверка батареи, мотора, дисплея, кабелей и износа."
          },
          laufrad: {
            title: "Правка восьмёрки колеса",
            desc: "Колесо бьёт или ослабли спицы? Аккуратно выровняем колесо на станке."
          }
        }
      },
      costCheck: {
        eyebrow: "Калькулятор цены",
        title: "Сколько примерно стоит ремонт?",
        lead: "Коротко опишите проблему — мы сразу покажем подходящие цены, и вы сможете отправить заявку в WhatsApp в один клик.",
        label: "Что случилось с велосипедом?",
        placeholder: "Например: Спустило заднее колесо и трёт тормоз. Или: Нужно большое ТО для e-bike.",
        submit: "Оценить стоимость",
        chips: [
          { label: "Прокол колеса", example: "Спустило заднее колесо, замена камеры" },
          { label: "Тормоза и передачи", example: "Тормоза трут и скачут передачи" },
          { label: "Большое ТО E-Bike", example: "Нужно большое ТО для e-bike" },
          { label: "Восьмёрка на колесе", example: "Восьмёрка на переднем колесе" },
          { label: "Классический велосипед", example: "Старому шоссейнику нужно большое ТО" }
        ],
        emptyStrong: "Мгновенная предварительная оценка",
        emptyText: "Опишите проблему слева или выберите пример и нажмите «Оценить стоимость».",
        needInputStrong: "Пожалуйста, кратко опишите проблему.",
        needInputText: "Например: «Прокол колеса» или «Большое ТО для e-bike».",
        resultEyebrow: "Предварительная оценка",
        estimatePrefix: "Ориентир: от",
        customHeadline: "Рекомендуем быструю оценку по фото",
        customTitle: "Индивидуальная оценка заранее",
        customSub: "Пришлите описание + 1 фото в WhatsApp — мы сразу назовём честную цену.",
        disclaimer: "Цены с НДС, без запчастей. Точную цену подтверждаем до начала работы.",
        sendWa: "Отправить в WhatsApp"
      },
      gallery: {
        eyebrow: "ДО И ПОСЛЕ",
        title: "От классики 70-х до современных E-Bike",
        lead: "Примеры работ из нашей мастерской в Berlin-Reinickendorf. Нажмите на фото, чтобы увеличить.",
        zoom: "Увеличить",
        cards: [
          { title: "Стальной шоссейник 70-х снова в строю", meta: "Большое ТО (от 89 €) и правка колеса" },
          { title: "Прокол и тормоз исправлены за минуты", meta: "Замена камеры от 18 € · Тормоза и передачи от 25 €" },
          { title: "Современный E-Bike в идеальном состоянии", meta: "E-Bike Check от 39 € · Большое ТО E-Bike от 150 €" }
        ],
        ctaText: "Хотите, чтобы ваш велосипед снова ехал идеально? Пришлите фото!",
        ctaBtn: "Отправить фото в WhatsApp",
        prev: "← Назад",
        next: "Далее →"
      },
      klassiker: {
        eyebrow: "Классика",
        title: "Любовь к старым велосипедам",
        lead: "Стальные рамы, голландские и шоссейные велосипеды 70-х: бережно возвращаем классику на дорогу.",
        bullets: [
          "Стальные рамы, голландские и шоссейные велосипеды 70–80-х",
          "Честная оценка того, что действительно стоит чинить",
          "Подходящие запчасти, тросики, подшипники и точная настройка"
        ],
        cta: "Спросить про классический велосипед"
      },
      hausbesuch: {
        eyebrow: "Выезд на дом",
        title: "Не можете привезти велосипед? Мы приедем к вам",
        text: "Электровелосипед слишком тяжёлый или спустило колесо? По договорённости ремонтируем прямо у вас в Berlin-Reinickendorf.",
        tags: ["Выезд на дом по записи", "Идеально для E-Bike и семей"],
        ctaWa: "Заказать выезд через WhatsApp"
      },
      ablauf: {
        eyebrow: "Как это работает",
        title: "Снова в седле за 3 шага",
        lead: "Просто, напрямую и без лишних формальностей.",
        steps: [
          { title: "Пришлите фото в WhatsApp", text: "Покажите проблему на фото или просто заезжайте без записи." },
          { title: "Чёткая цена заранее", text: "До начала ремонта называем точную стоимость — без сюрпризов." },
          { title: "Заберите готовый велосипед", text: "Многие ремонты готовы в тот же день — мы сразу напишем вам." }
        ]
      },
      contact: {
        eyebrow: "Адрес и часы работы",
        title: "Заезжайте или пишите напрямую",
        lead: "Мы находимся в Berlin-Reinickendorf — без записи в рабочие часы или с выездом на дом.",
        addressHeading: "Адрес мастерской",
        hoursHeading: "Часы работы",
        days: ["Вт–Пт", "Сб", "Вс–Пн"],
        closed: "закрыто",
        homeVisitNote: "Выезд на дом по договорённости",
        directHeading: "Прямой контакт",
        waWrite: "Написать в WhatsApp",
        openMaps: "Открыть в Google Maps"
      },
      footer: {
        desc: "Ваша веломастерская в Berlin-Reinickendorf. Быстрый и честный ремонт любых велосипедов.",
        navHeading: "Навигация",
        contactHeading: "Контакты",
        hoursLine: "Вт–Пт 10:00–18:00 · Сб 10:00–14:00",
        imprint: "Реквизиты",
        privacy: "Конфиденциальность"
      },
      faq: {
        eyebrow: "Частые вопросы",
        title: "Коротко и честно",
        items: [
          { q: "Нужно ли записываться заранее?", a: "Нет — приходите без записи на Hechelstraße 37 в часы работы или пришлите фото в WhatsApp." },
          { q: "Сколько времени занимает ремонт?", a: "Замена камеры занимает несколько минут, а большинство ремонтов готово в тот же день." },
          { q: "Вы чините все бренды, E-Bike и классику?", a: "Да! Городские, шоссейные велосипеды, E-Bike любых марок и винтажные стальные велосипеды 70–80-х." },
          { q: "Как работает выезд на дом?", a: "Напишите в WhatsApp или позвоните — договоримся о времени и приедем прямо к вам в Berlin-Reinickendorf." }
        ]
      }
    }
  };

  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      if (acc == null) return undefined;
      return acc[key];
    }, obj);
  }

  let currentLang = "de";
  let googleTranslateLoaded = false;

  function loadInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && T[saved]) return saved;
    } catch (e) {}
    return "de";
  }

  function applyTranslations(lang) {
    if (!T[lang]) lang = "de";
    currentLang = lang;
    const dict = T[lang];
    const meta = LANGUAGES.find(function (l) { return l.code === lang; }) || LANGUAGES[0];

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;

    if (document.body && !document.querySelector(".legal-main")) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = getByPath(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getByPath(dict, key);
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    // Update price prefixes (ab / from / desde / od / dès / от)
    document.querySelectorAll("[data-price-eur]").forEach(function (el) {
      const amount = el.getAttribute("data-price-eur");
      if (lang === "tr") {
        el.textContent = amount + " €'dan";
      } else if (lang === "en") {
        el.textContent = dict.services.fromPrefix + " €" + amount;
      } else {
        el.textContent = dict.services.fromPrefix + " " + amount + " €";
      }
    });

    // Update quick-fill example chips & data-example text
    document.querySelectorAll("[data-chip-index]").forEach(function (chip) {
      const idx = parseInt(chip.getAttribute("data-chip-index"), 10);
      const item = dict.costCheck && dict.costCheck.chips && dict.costCheck.chips[idx];
      if (item) {
        chip.textContent = item.label;
        chip.setAttribute("data-example", item.example);
      }
    });

    // Update gallery lightbox data attributes
    document.querySelectorAll("[data-gallery-index]").forEach(function (card) {
      const idx = parseInt(card.getAttribute("data-gallery-index"), 10);
      const item = dict.gallery && dict.gallery.cards && dict.gallery.cards[idx];
      if (item) {
        card.setAttribute("data-lightbox-title", item.title);
        card.setAttribute("data-lightbox-caption", item.meta);
      }
    });

    // Update switcher button labels & active states
    document.querySelectorAll(".lang-btn__code").forEach(function (el) {
      el.textContent = meta.short;
    });
    document.querySelectorAll(".lang-option").forEach(function (btn) {
      const isCurrent = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-checked", isCurrent ? "true" : "false");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    window.dispatchEvent(new CustomEvent("juans:langchange", { detail: { lang: lang, dict: dict } }));
  }

  function loadGoogleTranslate(containerId) {
    const holder = document.getElementById(containerId);
    if (!holder) return;
    holder.hidden = false;

    if (googleTranslateLoaded) return;
    googleTranslateLoaded = true;

    window.juansInitGoogleTranslate = function () {
      if (window.google && window.google.translate && window.google.translate.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "de",
            autoDisplay: false
          },
          containerId
        );
      }
    };

    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=juansInitGoogleTranslate";
    script.async = true;
    document.head.appendChild(script);
  }

  function buildLanguageSwitcher() {
    const headerInner = document.querySelector(".site-header__inner");
    if (!headerInner || document.getElementById("lang-switcher")) return;

    const wrap = document.createElement("div");
    wrap.className = "lang-switcher";
    wrap.id = "lang-switcher";
    wrap.setAttribute("translate", "no");

    const optionsHtml = LANGUAGES.map(function (l) {
      return (
        '<button type="button" class="lang-option" role="menuitemradio" data-lang="' +
        l.code +
        '" aria-checked="false">' +
        '<span class="lang-option__flag" aria-hidden="true">' +
        l.flag +
        "</span>" +
        '<span class="lang-option__name">' +
        l.label +
        "</span>" +
        "</button>"
      );
    }).join("");

    wrap.innerHTML =
      '<button type="button" class="lang-btn" id="lang-toggle" aria-haspopup="true" aria-expanded="false" aria-label="Sprache wählen / Choose language">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      '<path d="M3 12h18"/>' +
      '<path d="M12 3a13 13 0 0 1 0 18"/>' +
      '<path d="M12 3a13 13 0 0 0 0 18"/>' +
      "</svg>" +
      '<span class="lang-btn__code">DE</span>' +
      '<svg class="lang-btn__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="6 9 12 15 18 9"/>' +
      "</svg>" +
      "</button>" +
      '<div class="lang-menu" id="lang-menu" role="menu" hidden>' +
      '<div class="lang-menu__grid">' +
      optionsHtml +
      "</div>" +
      '<div class="lang-menu__divider"></div>' +
      '<button type="button" class="lang-more-btn" id="lang-more-btn" data-i18n="nav.moreLanguages">Alle 130+ Sprachen (Google)</button>' +
      '<div class="lang-google-wrap" id="google_translate_element" hidden></div>' +
      "</div>";

    // Place cleanly right before nav-toggle (visible on BOTH desktop & mobile!)
    const navToggle = document.getElementById("nav-toggle");
    if (navToggle && navToggle.parentNode === headerInner) {
      headerInner.insertBefore(wrap, navToggle);
    } else {
      headerInner.appendChild(wrap);
    }

    const btn = document.getElementById("lang-toggle");
    const menu = document.getElementById("lang-menu");
    const moreBtn = document.getElementById("lang-more-btn");

    function closeMenu() {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }

    function openMenu() {
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    }

    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      if (menu.hidden) {
        openMenu();
      } else {
        closeMenu();
      }
    });

    wrap.querySelectorAll(".lang-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        const chosen = opt.getAttribute("data-lang");
        applyTranslations(chosen);
        closeMenu();
      });
    });

    if (moreBtn) {
      moreBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        // Reset to German base text so Google Translate translates cleanly from pageLanguage: "de"
        if (currentLang !== "de") {
          applyTranslations("de");
        }
        loadGoogleTranslate("google_translate_element");
      });
    }

    document.addEventListener("click", function (event) {
      if (!menu.hidden && !wrap.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu();
        btn.focus();
      }
    });
  }

  window.JUANS_I18N = {
    getLang: function () { return currentLang; },
    getDict: function () { return T[currentLang] || T.de; },
    setLang: applyTranslations
  };

  document.addEventListener("DOMContentLoaded", function () {
    buildLanguageSwitcher();
    applyTranslations(loadInitialLang());
  });
})();
