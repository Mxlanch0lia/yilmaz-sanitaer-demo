/* Yilmaz Sanitär & Heizung – language switch + lazy n8n chat loader */
(function () {
  "use strict";

  var STORAGE_KEY = "yilmaz-lang";

  var I18N = {
    de: {
      "a11y.skip": "Zum Inhalt springen",
      "brand.aria": "Yilmaz Sanitär & Heizung – Startseite",
      "brand.sub": "Mehmet Yilmaz · Hamburg-Wilhelmsburg",
      "nav.aria": "Hauptnavigation",
      "lang.aria": "Sprache wählen",
      "nav.services": "Leistungen",
      "nav.area": "Einsatzgebiet",
      "nav.prices": "Preise",
      "nav.reviews": "Bewertungen",
      "nav.faq": "FAQ",
      "nav.contact": "Kontakt",
      "cta.call": "Jetzt anrufen",
      "cta.whatsapp": "WhatsApp",
      "hero.badge": "Sanitär- & Heizungsinstallateur · 15 Jahre Erfahrung",
      "hero.h1a": "Klempner in Wilhelmsburg.",
      "hero.h1b": "Notdienst 24/7.",
      "hero.lead": "Mehmet Yilmaz ist Ihr Sanitär- und Heizungsinstallateur für Wilhelmsburg, Veddel, Harburg, Hamm und Rothenburgsort. Rohrreinigung, Wasserhahn, WC-Spülkasten – und im Notdienst rund um die Uhr erreichbar.",
      "hero.hours": "Mo–Fr 7–18 Uhr · Sa 8–13 Uhr · Notdienst 24/7",
      "hero.stat1Label": "Erfahrung",
      "hero.stat1": "15 Jahre",
      "hero.stat2Label": "Einsatzgebiet",
      "hero.stat2": "Hamburger Süden",
      "hero.stat3Label": "Notdienst",
      "hero.stat3": "24/7",
      "hero.emergencyTitle": "Notfall? Wasser läuft aus?",
      "hero.emergencyText": "Rohrbruch, Wasserschaden oder verstopfte Toilette: Rufen Sie sofort an. Wir sind 24/7 erreichbar – auch nachts und am Wochenende.",
      "hero.emergencyCta": "24/7 Notdienst anrufen",
      "hero.emergencyNote": "Notdienst-Zuschlag nachts/Wochenende: +50 %",
      "services.eyebrow": "Leistungen",
      "services.title": "Handwerk, das sitzt.",
      "services.lead": "Vom tropfenden Hahn bis zum Rohrbruch: Ich kümmere mich um die Sanitär- und Heizungsthemen in Ihrem Zuhause – sauber, nachvollziehbar und ohne Überraschungen.",
      "svc1.title": "Rohrreinigung",
      "svc1.text": "Verstopfte Abflüsse in Küche, Bad oder Dusche? Ich reinige die Leitung und schaue, ob mehr dahintersteckt.",
      "svc1.priceLabel": "Rohrreinigung",
      "svc1.price": "ab 89 €",
      "svc2.title": "Wasserhahn tauschen",
      "svc2.text": "Tropfender oder schwergängiger Hahn? Ich tausche ihn aus und prüfe die Anschlüsse auf Dichtheit.",
      "svc2.priceLabel": "Wasserhahn tauschen",
      "svc2.price": "ab 79 €",
      "svc3.title": "WC-Spülkasten Reparatur",
      "svc3.text": "Spült nicht mehr richtig oder läuft ständig? Ich repariere den Spülkasten und stelle die Spülmenge wieder ein.",
      "svc3.priceLabel": "WC-Spülkasten Reparatur",
      "svc3.price": "ab 69 €",
      "svc4.title": "Notdienst 24/7",
      "svc4.text": "Rohrbruch, Wasserschaden oder verstopfte Toilette: Ich bin rund um die Uhr erreichbar – auch nachts und am Wochenende.",
      "svc4.priceLabel": "Notdienst-Zuschlag",
      "svc4.price": "+50 %",
      "svc5.title": "Sanitär-Montage",
      "svc5.text": "Neue Armaturen, Waschbecken oder Bad-Teile? Ich montiere sie passend und prüfe die Anschlüsse.",
      "svc5.priceLabel": "Arbeitsstunde",
      "svc5.price": "ab 65 €",
      "svc6.title": "Heizung & Warmwasser",
      "svc6.text": "Heizung oder Warmwasser macht Probleme? Ich schaue mir die Anlage an und sage Ihnen, was zu tun ist.",
      "svc6.priceLabel": "Arbeitsstunde",
      "svc6.price": "ab 65 €",
      "services.note": "Alle genannten Preise sind „ab“-Preise. Genaue Preise nach Besichtigung.",
      "area.eyebrow": "Einsatzgebiet",
      "area.title": "Zuhause im Hamburger Süden.",
      "area.lead": "Ich arbeite vor allem in diesen Stadtteilen. Kurze Wege, bekannte Nachbarschaft – und ein Ansprechpartner, der wirklich kommt.",
      "area.d1": "Wilhelmsburg",
      "area.d2": "Veddel",
      "area.d3": "Harburg",
      "area.d4": "Hamm",
      "area.d5": "Rothenburgsort",
      "area.extraTitle": "Restliches Hamburg? Ja.",
      "area.extraText": "Auch außerhalb des Kerngebiets komme ich gerne – mit 20 € Anfahrtszuschlag.",
      "area.caption": "Schematische Darstellung – keine echte Karte.",
      "area.mapLabel": "Schematische Karte des Einsatzgebiets im Hamburger Süden",
      "area.mapTitle": "Schematische Karte des Einsatzgebiets im Hamburger Süden",
      "area.mapDesc": "Wilhelmsburg, Veddel, Harburg, Hamm und Rothenburgsort liegen im Kerngebiet. Der Rest von Hamburg ist mit 20 Euro Anfahrtszuschlag möglich.",
      "area.mapBadge": "Kerngebiet",
      "area.mapBadgeSub": "ohne Anfahrtszuschlag",
      "area.mapExtraTitle": "Restliches Hamburg",
      "area.mapExtraSub": "+20 € Anfahrt",
      "area.mapCaption": "Kerngebiet: Wilhelmsburg, Veddel, Harburg, Hamm, Rothenburgsort. Alles andere in Hamburg: +20 € Anfahrtszuschlag.",
      "prices.eyebrow": "Preise ab",
      "prices.title": "Klare Richtwerte, keine Überraschungen.",
      "prices.lead": "Was Sie vorab wissen sollten: Die genannten Preise sind „ab“-Preise. Den genauen Preis nenne ich nach der Besichtigung – vorher, nicht nachher.",
      "price.p1": "Anfahrt Hamburg-Süd",
      "price.p1v": "ab 29 €",
      "price.p2": "Arbeitsstunde",
      "price.p2v": "ab 65 €",
      "price.p3": "Rohrreinigung",
      "price.p3v": "ab 89 €",
      "price.p4": "Wasserhahn tauschen",
      "price.p4v": "ab 79 €",
      "price.p5": "WC-Spülkasten Reparatur",
      "price.p5v": "ab 69 €",
      "price.p6": "Notdienst-Zuschlag nachts/Wochenende",
      "price.p6v": "+50 %",
      "prices.note": "Genaue Preise nach Besichtigung. Der Notdienst-Zuschlag von 50 % gilt nachts sowie am Wochenende.",
      "prices.emergencyTitle": "Im Notfall zählt jede Minute.",
      "prices.emergencyText": "Wasser läuft aus, Rohrbruch oder Wasserschaden? Rufen Sie sofort an. Drehen Sie, wenn möglich, den Hauptwasserhahn zu.",
      "prices.emergencyNote": "24/7 erreichbar · auch nachts und am Wochenende",
      "reviews.eyebrow": "Bewertungen",
      "reviews.title": "Das sagen Nachbarn.",
      "reviews.lead": "Drei Beispielstimmen aus der Demo-Version. Echte Kundenbewertungen werden nach Freigabe ergänzt.",
      "reviews.badge": "Beispiel",
      "r1.quote": "„Am Telefon war alles schnell geklärt. Der Termin passte, die verstopfte Küchenleitung war schnell frei und der Preis war vorher klar.“",
      "r1.name": "Sabine K.",
      "r1.meta": "Wilhelmsburg",
      "r2.quote": "„Nachts stand das Wasser im Bad. Ein Anruf, eine kurze Erklärung – und ich wusste sofort, was ich tun soll. Danke!“",
      "r2.name": "Ahmet T.",
      "r2.meta": "Veddel",
      "r3.quote": "„WC-Spülkasten repariert, alles verständlich erklärt und die Baustelle sauber hinterlassen. Gerne wieder.“",
      "r3.name": "Julia M.",
      "r3.meta": "Harburg",
      "faq.eyebrow": "FAQ",
      "faq.title": "Häufige Fragen.",
      "faq.lead": "Die wichtigsten Antworten vor dem Anruf. Etwas nicht dabei? Rufen Sie einfach an oder schreiben Sie per WhatsApp.",
      "q1.q": "Was kostet eine Rohrreinigung?",
      "q1.a": "Eine Rohrreinigung startet bei 89 €. Der genaue Preis hängt von der Leitung und dem Aufwand ab – ich nenne ihn nach der Besichtigung.",
      "q2.q": "Kommen Sie auch nach Altona?",
      "q2.a": "Ja. Altona liegt außerhalb des Kerngebiets, dort kommt ein Anfahrtszuschlag von 20 € dazu. Der genaue Preis wird nach der Besichtigung genannt.",
      "q3.q": "Wasser läuft aus der Decke – was soll ich tun?",
      "q3.a": "Rufen Sie sofort an: +49 40 000000. Drehen Sie, wenn möglich, den Hauptwasserhahn zu. Bei Wasser in der Nähe von Strom schalten Sie die Sicherung aus.",
      "q4.q": "Arbeiten Sie samstags?",
      "q4.a": "Samstags bin ich von 8 bis 13 Uhr da. Notfälle wie Rohrbruch oder Wasserschaden bearbeite ich 24/7 – nachts und am Wochenende mit 50 % Notdienst-Zuschlag.",
      "q5.q": "Was kostet ein Notdienst nachts?",
      "q5.a": "Nachts und am Wochenende gilt ein Notdienst-Zuschlag von 50 %. Der genaue Preis richtet sich nach der Arbeit und wird nach der Besichtigung genannt. Im Notfall: sofort anrufen unter +49 40 000000.",
      "contact.eyebrow": "Kontakt",
      "contact.title": "Erreichbar, wenn Sie mich brauchen.",
      "contact.lead": "Am schnellsten geht es telefonisch. Für Fotos oder eine kurze Beschreibung nutzen Sie gerne WhatsApp oder E-Mail.",
      "contact.phoneLabel": "Telefon",
      "contact.phoneNote": "Mo–Fr 7–18 Uhr · Sa 8–13 Uhr",
      "contact.waLabel": "WhatsApp",
      "contact.waValue": "Nachricht schreiben",
      "contact.waNote": "Kurze Nachricht genügt",
      "contact.mailLabel": "E-Mail",
      "contact.mailNote": "Für schriftliche Anfragen",
      "contact.hoursTitle": "Öffnungszeiten",
      "contact.hours1Label": "Montag–Freitag",
      "contact.hours1Value": "7–18 Uhr",
      "contact.hours2Label": "Samstag",
      "contact.hours2Value": "8–13 Uhr",
      "contact.hours3Label": "Notdienst",
      "contact.hours3Value": "24/7",
      "contact.hoursNote": "Notdienst bei Rohrbruch, Wasserschaden und verstopfter Toilette – auch nachts und am Wochenende.",
      "footer.tagline": "Mehmet Yilmaz · Sanitär- und Heizungsinstallateur · Hamburg-Wilhelmsburg",
      "footer.impressum": "Impressum",
      "footer.datenschutz": "Datenschutz",
      "footer.legalAria": "Rechtliches",
      "footer.badge": "Demo-Projekt · fiktiver Betrieb",
      "footer.rights": "© 2026 Yilmaz Sanitär & Heizung",
      "callbar.text": "Jetzt anrufen",
      "chat.legalText": "KI-Assistent · Antworten ohne Gewähr ·",
      "chat.legalLink": "Datenschutz"
    },
    en: {
      "a11y.skip": "Skip to content",
      "brand.aria": "Yilmaz Sanitär & Heizung – home",
      "brand.sub": "Mehmet Yilmaz · Hamburg-Wilhelmsburg",
      "nav.aria": "Main navigation",
      "lang.aria": "Choose language",
      "nav.services": "Services",
      "nav.area": "Service area",
      "nav.prices": "Prices",
      "nav.reviews": "Reviews",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "cta.call": "Call now",
      "cta.whatsapp": "WhatsApp",
      "hero.badge": "Sanitary & heating installer · 15 years of experience",
      "hero.h1a": "Plumber in Wilhelmsburg.",
      "hero.h1b": "Emergency service 24/7.",
      "hero.lead": "Mehmet Yilmaz is your sanitary and heating installer for Wilhelmsburg, Veddel, Harburg, Hamm and Rothenburgsort. Drain cleaning, taps, WC cisterns – and emergency service around the clock.",
      "hero.hours": "Mon–Fri 7 am–6 pm · Sat 8 am–1 pm · Emergency service 24/7",
      "hero.stat1Label": "Experience",
      "hero.stat1": "15 years",
      "hero.stat2Label": "Service area",
      "hero.stat2": "Southern Hamburg",
      "hero.stat3Label": "Emergency service",
      "hero.stat3": "24/7",
      "hero.emergencyTitle": "Emergency? Water leaking?",
      "hero.emergencyText": "Burst pipe, water damage or blocked toilet: call immediately. I am available 24/7 – including nights and weekends.",
      "hero.emergencyCta": "Call 24/7 emergency service",
      "hero.emergencyNote": "Night/weekend emergency surcharge: +50%",
      "services.eyebrow": "Services",
      "services.title": "Craftsmanship you can rely on.",
      "services.lead": "From a dripping tap to a burst pipe: I take care of the sanitary and heating issues in your home – clean, transparent and without surprises.",
      "svc1.title": "Drain cleaning",
      "svc1.text": "Blocked drains in the kitchen, bathroom or shower? I clean the pipe and check whether there is more to it.",
      "svc1.priceLabel": "Drain cleaning",
      "svc1.price": "from €89",
      "svc2.title": "Replacing taps",
      "svc2.text": "Dripping or stiff tap? I replace it and check the connections for leaks.",
      "svc2.priceLabel": "Replacing taps",
      "svc2.price": "from €79",
      "svc3.title": "WC cistern repair",
      "svc3.text": "Not flushing properly or running constantly? I repair the cistern and readjust the flush volume.",
      "svc3.priceLabel": "WC cistern repair",
      "svc3.price": "from €69",
      "svc4.title": "Emergency service 24/7",
      "svc4.text": "Burst pipe, water damage or blocked toilet: I am available around the clock – including nights and weekends.",
      "svc4.priceLabel": "Emergency surcharge",
      "svc4.price": "+50%",
      "svc5.title": "Sanitary installation",
      "svc5.text": "New fittings, washbasins or bathroom parts? I install them properly and check the connections.",
      "svc5.priceLabel": "Hourly rate",
      "svc5.price": "from €65",
      "svc6.title": "Heating & hot water",
      "svc6.text": "Heating or hot water playing up? I take a look at the system and tell you what needs to be done.",
      "svc6.priceLabel": "Hourly rate",
      "svc6.price": "from €65",
      "services.note": "All prices are starting prices. Exact prices after inspection.",
      "area.eyebrow": "Service area",
      "area.title": "At home in southern Hamburg.",
      "area.lead": "I mainly work in these districts. Short distances, familiar neighbourhoods – and a contact person who actually turns up.",
      "area.d1": "Wilhelmsburg",
      "area.d2": "Veddel",
      "area.d3": "Harburg",
      "area.d4": "Hamm",
      "area.d5": "Rothenburgsort",
      "area.extraTitle": "Rest of Hamburg? Yes.",
      "area.extraText": "I am also happy to come outside the core area – with a €20 travel surcharge.",
      "area.caption": "Schematic illustration – not a real map.",
      "area.mapLabel": "Schematic map of the service area in southern Hamburg",
      "area.mapTitle": "Schematic map of the service area in southern Hamburg",
      "area.mapDesc": "Wilhelmsburg, Veddel, Harburg, Hamm and Rothenburgsort are in the core area. The rest of Hamburg is available with a €20 travel surcharge.",
      "area.mapBadge": "Core area",
      "area.mapBadgeSub": "no travel surcharge",
      "area.mapExtraTitle": "Rest of Hamburg",
      "area.mapExtraSub": "+€20 travel",
      "area.mapCaption": "Core area: Wilhelmsburg, Veddel, Harburg, Hamm, Rothenburgsort. Everywhere else in Hamburg: +€20 travel surcharge.",
      "prices.eyebrow": "Prices from",
      "prices.title": "Clear guide prices, no surprises.",
      "prices.lead": "What you should know in advance: the prices stated are starting prices. I give you the exact price after the inspection – before the work, not after.",
      "price.p1": "Travel Hamburg-South",
      "price.p1v": "from €29",
      "price.p2": "Hourly rate",
      "price.p2v": "from €65",
      "price.p3": "Drain cleaning",
      "price.p3v": "from €89",
      "price.p4": "Replacing taps",
      "price.p4v": "from €79",
      "price.p5": "WC cistern repair",
      "price.p5v": "from €69",
      "price.p6": "Emergency surcharge nights/weekends",
      "price.p6v": "+50%",
      "prices.note": "Exact prices after inspection. The 50% emergency surcharge applies at night and at weekends.",
      "prices.emergencyTitle": "Every minute counts in an emergency.",
      "prices.emergencyText": "Water leaking, burst pipe or water damage? Call immediately. If possible, turn off the main water valve.",
      "prices.emergencyNote": "Available 24/7 · including nights and weekends",
      "reviews.eyebrow": "Reviews",
      "reviews.title": "What neighbours say.",
      "reviews.lead": "Three sample reviews from the demo version. Real customer reviews will be added once approved.",
      "reviews.badge": "Sample",
      "r1.quote": "“Everything was sorted out quickly on the phone. The appointment worked, the blocked kitchen drain was cleared quickly and the price was clear beforehand.”",
      "r1.name": "Sabine K.",
      "r1.meta": "Wilhelmsburg",
      "r2.quote": "“At night the water was standing in the bathroom. One call, a short explanation – and I immediately knew what to do. Thank you!”",
      "r2.name": "Ahmet T.",
      "r2.meta": "Veddel",
      "r3.quote": "“WC cistern repaired, everything explained clearly and the workplace left clean. Any time again.”",
      "r3.name": "Julia M.",
      "r3.meta": "Harburg",
      "faq.eyebrow": "FAQ",
      "faq.title": "Frequently asked questions.",
      "faq.lead": "The most important answers before you call. Anything missing? Just call or send a WhatsApp message.",
      "q1.q": "How much does drain cleaning cost?",
      "q1.a": "Drain cleaning starts at €89. The exact price depends on the pipe and the work involved – I will give it to you after the inspection.",
      "q2.q": "Do you also come to Altona?",
      "q2.a": "Yes. Altona is outside the core area, so a €20 travel surcharge applies. The exact price will be given after the inspection.",
      "q3.q": "Water is coming through the ceiling – what should I do?",
      "q3.a": "Call immediately: +49 40 000000. If possible, turn off the main water valve. If water is near electricity, switch off the fuse.",
      "q4.q": "Do you work on Saturdays?",
      "q4.a": "On Saturdays I am available from 8 am to 1 pm. Emergencies such as burst pipes or water damage are handled 24/7 – with a 50% emergency surcharge at night and at weekends.",
      "q5.q": "How much is an emergency call at night?",
      "q5.a": "A 50% emergency surcharge applies at night and at weekends. The exact price depends on the work and will be given after the inspection. In an emergency: call immediately on +49 40 000000.",
      "contact.eyebrow": "Contact",
      "contact.title": "There when you need me.",
      "contact.lead": "The fastest way is by phone. For photos or a short description, feel free to use WhatsApp or email.",
      "contact.phoneLabel": "Phone",
      "contact.phoneNote": "Mon–Fri 7 am–6 pm · Sat 8 am–1 pm",
      "contact.waLabel": "WhatsApp",
      "contact.waValue": "Send a message",
      "contact.waNote": "A short message is enough",
      "contact.mailLabel": "Email",
      "contact.mailNote": "For written enquiries",
      "contact.hoursTitle": "Opening hours",
      "contact.hours1Label": "Monday–Friday",
      "contact.hours1Value": "7 am–6 pm",
      "contact.hours2Label": "Saturday",
      "contact.hours2Value": "8 am–1 pm",
      "contact.hours3Label": "Emergency service",
      "contact.hours3Value": "24/7",
      "contact.hoursNote": "Emergency service for burst pipes, water damage and blocked toilets – including nights and weekends.",
      "footer.tagline": "Mehmet Yilmaz · Sanitary and heating installer · Hamburg-Wilhelmsburg",
      "footer.impressum": "Legal notice",
      "footer.datenschutz": "Privacy policy",
      "footer.legalAria": "Legal information",
      "footer.badge": "Demo project · fictional business",
      "footer.rights": "© 2026 Yilmaz Sanitär & Heizung",
      "callbar.text": "Call now",
      "chat.legalText": "AI assistant · Answers without guarantee ·",
      "chat.legalLink": "Privacy policy"
    }
  };

  var chatState = {
    loading: false,
    loaded: false,
    app: null,
    module: null,
    dirty: false
  };

  function currentLang() {
    return document.documentElement.lang === "en" ? "en" : "de";
  }

  function applyI18n(root) {
    var lang = currentLang();
    var dict = I18N[lang] || I18N.de;
    var scope = root || document;

    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n")];
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    scope.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) {
          var value = dict[parts[1].trim()];
          if (typeof value === "string") {
            el.setAttribute(parts[0].trim(), value);
          }
        }
      });
    });
  }

  function updateSwitcher() {
    var lang = currentLang();
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLanguage(lang) {
    var next = lang === "en" ? "en" : "de";
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}

    applyI18n(document);
    updateSwitcher();

    if (chatState.loaded && chatState.module && !chatState.dirty) {
      startChat(chatState.module);
    }
  }

  /* ---------- n8n chat: lazy load ---------- */

  function fixChatHeading() {
    var heading = document.querySelector("#n8n-chat .chat-header h1");
    if (!heading) return;

    var title = document.createElement("p");
    title.className = "chat-title";
    title.setAttribute("role", "heading");
    title.setAttribute("aria-level", "2");
    title.textContent = heading.textContent;
    heading.replaceWith(title);
  }

  function injectChatLegal() {
    var footer = document.querySelector("#n8n-chat .chat-footer");
    if (!footer || footer.querySelector(".chat-legal")) return;

    var legal = document.createElement("div");
    legal.className = "chat-legal";
    legal.innerHTML = '<span data-i18n="chat.legalText"></span> <a href="datenschutz.html" data-i18n="chat.legalLink"></a>';
    footer.appendChild(legal);
    applyI18n(legal);
  }

  function startChat(mod) {
    var target = document.getElementById("n8n-chat");
    if (!target || typeof mod.createChat !== "function" || typeof window.buildChatOptions !== "function") return;

    if (chatState.app && typeof chatState.app.unmount === "function") {
      try {
        chatState.app.unmount();
      } catch (e) {}
    }
    target.innerHTML = "";

    chatState.module = mod;
    chatState.app = mod.createChat(window.buildChatOptions(currentLang()));
    chatState.loaded = true;
    chatState.loading = false;
    fixChatHeading();
    injectChatLegal();
  }

  function ensureChat() {
    if (chatState.loading || chatState.loaded) return;
    if (typeof window.buildChatOptions !== "function") return;
    chatState.loading = true;

    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "vendor/n8n-chat/style.css";
    link.onload = function () {
      import("./vendor/n8n-chat/chat.bundle.es.js")
        .then(function (mod) {
          startChat(mod);
        })
        .catch(function () {
          chatState.loading = false;
        });
    };
    link.onerror = function () {
      chatState.loading = false;
    };
    document.head.appendChild(link);
  }

  function observeChat() {
    var target = document.getElementById("n8n-chat");
    if (!target || typeof MutationObserver === "undefined") return;

    new MutationObserver(function () {
      fixChatHeading();
      injectChatLegal();
    }).observe(target, { childList: true, subtree: true });
  }

  function scheduleChat() {
    var run = function () {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(ensureChat, { timeout: 2000 });
      } else {
        ensureChat();
      }
    };

    if (document.readyState === "complete") {
      setTimeout(run, 4000);
    } else {
      window.addEventListener("load", function () {
        setTimeout(run, 4000);
      }, { once: true });
    }
  }

  function init() {
    var stored = "de";
    try {
      stored = localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "de";
    } catch (e) {}
    setLanguage(stored);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });

    ["scroll", "click", "touchstart", "keydown"].forEach(function (evt) {
      window.addEventListener(evt, ensureChat, { once: true, passive: true });
    });

    document.addEventListener("input", function (event) {
      if (event.target && event.target.closest && event.target.closest("#n8n-chat")) {
        chatState.dirty = true;
      }
    }, true);

    observeChat();
    scheduleChat();
  }

  init();
})();
