/* Yilmaz Sanitär · v4 · status pill, estimator, zone map, FAQ, DE/EN, lazy n8n chat */
(function () {
  "use strict";

  /* ================= facts (single source for all arithmetic) ================= */

  var PRICE = { pipe: 89, tap: 79, wc: 69 };
  var TRAVEL = 29;        // Anfahrt Hamburg-Süd
  var TRAVEL_REST = 20;   // Zuschlag übriges Hamburg
  var NIGHT_RATE = 0.5;   // Notdienst-Zuschlag nachts/Wochenende, here applied to the service price only

  function estimate(svc, zone, time) {
    var base = PRICE[svc];
    var far = zone === "rest" ? TRAVEL_REST : 0;
    var night = time === "night" ? base * NIGHT_RATE : 0;
    return { base: base, travel: TRAVEL, far: far, night: night, total: base + TRAVEL + far + night };
  }

  /* Opening hours in Europe/Berlin: Mo–Fr 7–18, Sa 8–13. Otherwise only the 24/7 emergency line. */
  function berlinParts(date) {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(date);
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: o.weekday, minutes: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }

  function openStatus(date) {
    var p = berlinParts(date);
    if (p.day === "Sat") {
      return p.minutes >= 480 && p.minutes < 780 ? { open: true, until: 13 } : { open: false };
    }
    if (p.day === "Sun") return { open: false };
    return p.minutes >= 420 && p.minutes < 1080 ? { open: true, until: 18 } : { open: false };
  }

  if (typeof document === "undefined") {
    if (typeof module !== "undefined") module.exports = { estimate: estimate, openStatus: openStatus };
    return;
  }

  /* ================= i18n ================= */

  var STORAGE_KEY = "yilmaz-lang";
  var TEL = '<a href="tel:+4940000000">+49 40 000000</a>';

  var EN = {
    "doc.title": "Plumber / emergency plumbing in Hamburg-Wilhelmsburg | Yilmaz Sanitär",
    "doc.desc": "Plumber and 24/7 emergency plumbing service in Hamburg-Wilhelmsburg: Mehmet Yilmaz, plumbing and heating installer. Drain cleaning from €89, serving Wilhelmsburg, Veddel, Harburg, Hamm and Rothenburgsort.",
    "skip": "Skip to content",
    "brand.aria": "Yilmaz Sanitär – home",
    "nav.aria": "Main navigation",
    "lang.aria": "Choose language",
    "nav.1": "Services", "nav.2": "Service area", "nav.3": "Prices", "nav.5": "Questions", "nav.6": "Contact",
    "hero.h1": "Plumber in Wilhelmsburg. <span>On call 24/7.</span>",
    "hero.lead": "Mehmet Yilmaz, plumbing and heating installer in Hamburg-Wilhelmsburg, 15 years in the trade. Drain cleaning, taps, toilet cisterns – and on call around the clock for burst pipes, water damage and blocked toilets.",
    "cta.call": "Call now",
    "est.title": "Roughly what will it cost?", "est.badge": "Non-binding estimate",
    "est.l1": "What needs doing?", "est.l2": "Where?", "est.l3": "When?",
    "svc.pipe": "Drain cleaning", "svc.tap": "Tap replacement", "svc.wc": "Toilet cistern repair",
    "p.89": "from €89", "p.79": "from €79", "p.69": "from €69", "ab": "from",
    "est.core": "Core area", "est.rest": "Rest of Hamburg",
    "est.day": "Regular", "est.night": "Night / weekend",
    "est.sum": "Roughly, in total",
    "est.note": "How it adds up: job + €29 call-out (rest of Hamburg + €20). The 50% night and weekend surcharge is applied to the job price only here. Not a fixed price – exact prices after an on-site look.",
    "fact.1v": "15 years", "fact.1l": "Experience",
    "fact.2v": "<i>Mon–Fri 7am–6pm</i> · <i>Sat 8am–1pm</i>", "fact.2l": "Regular hours",
    "fact.3l": "Emergency line",
    "fact.4v": "€29", "fact.4l": "Call-out, south Hamburg",
    "s1.tag": "Services",
    "s1.h": "Three repairs with a starting price. <span>Three emergencies, any hour.</span>",
    "s1.figalt": "Drawing: a washbasin with a blocked drain pipe",
    "kind.rep": "Repair", "kind.sos": "Emergency",
    "s1.c1": "Clearing blocked drains and pipes.",
    "s1.c2": "The old tap is replaced with a new one.",
    "s1.c3": "Repairs to the toilet cistern.",
    "s1.c4": "Shut the main valve and call right away.",
    "s1.c5": "Emergency service around the clock.",
    "s1.c6": "Emergency service around the clock.",
    "s1.calc": "See the rough price", "s1.callnow": "Call right away",
    "n.1": "Burst pipe", "n.2": "Water damage", "n.3": "Blocked toilet",
    "sos.tag": "Emergency service around the clock",
    "sos.h": "Shut the main valve and call right away.",
    "sos.meta": "Night and weekend surcharge: + 50%",
    "s2.tag": "Service area",
    "s2.h": "Five districts around the Elbe island. <span>The rest of Hamburg for €20 extra.</span>",
    "s2.hint": "Pick a district – the map shows where it is and what the call-out costs.",
    "s2.rest": "Rest of Hamburg",
    "map.t": "Schematic map of the service area",
    "map.d": "Hamm and Rothenburgsort lie north of the Norderelbe, Wilhelmsburg and Veddel on the Elbe island between Norderelbe and Süderelbe, Harburg south of the Süderelbe. Elsewhere in Hamburg a €20 travel surcharge applies.",
    "map.rest2": "+ €20 call-out", "map.port": "Port",
    "zc.loc": "Where", "zc.travel": "Call-out",
    "map.cap": "Schematic drawing, not to scale.",
    "s3.tag": "Starting prices",
    "s3.h": "The whole price list. <span>Seven lines.</span>",
    "s3.board": "Price list",
    "s3.note": "All figures are starting prices. Exact prices after an on-site look.",
    "pr.1": "Call-out, south Hamburg", "pr.2": "Hourly rate",
    "pr.6": "Emergency surcharge, night / weekend", "pr.7": "Travel surcharge, rest of Hamburg",
    "s4.tag": "Reviews",
    "s4.h": "Room for three customer reviews. <span>Until then: samples.</span>",
    "s4.ex": "Sample",
    "s4.q1": "“Called in the evening and was told straight away what it starts at. The drain runs again.”",
    "s4.q2": "“The tap has stopped dripping. The price was agreed beforehand.”",
    "s4.q3": "“Saturday night, bathroom under water. He picked up the phone.”",
    "s4.note": "These three texts are placeholders and were not written by real customers. Real reviews follow once approved.",
    "s5.tag": "Common questions",
    "s5.side": "Your question isn't here? Call, or send a WhatsApp message.",
    "s5.h": "Five questions <span>that come up on every call.</span>",
    "f.q1": "How much is drain cleaning?",
    "f.a1": "From €89, plus the call-out: €29 in south Hamburg. The final figure depends on the pipe – exact prices after an on-site look.",
    "f.q2": "Do you come out to Altona?",
    "f.a2": "Yes. Altona is outside the core area, so a €20 travel surcharge is added. That goes for all of Hamburg outside Wilhelmsburg, Veddel, Harburg, Hamm and Rothenburgsort.",
    "f.q3": "Water is leaking at my place – what now?",
    "f.a3": "Shut the main valve and call right away: " + TEL + ". The emergency line is open around the clock.",
    "f.q4": "Do you work Saturdays?",
    "f.a4": "Yes, Saturdays from 8 am to 1 pm, Monday to Friday from 7 am to 6 pm. For burst pipes, water damage and blocked toilets the emergency line is open around the clock.",
    "f.q5": "How much is an emergency call at night?",
    "f.a5": "At night and at weekends a 50% surcharge is added. There is no fixed amount up front – exact prices after an on-site look. In an emergency, just call: " + TEL + ".",
    "s6.tag": "Contact",
    "s6.h": "The phone is the fastest way.",
    "s6.telaria": "Call now: +49 40 000000",
    "s6.wa": "Send a message", "s6.mail": "Email", "s6.hours": "Hours",
    "s6.h1": "Mon–Fri", "s6.h1v": "7 am – 6 pm", "s6.h2": "Sat", "s6.h2v": "8 am – 1 pm",
    "s6.who": "Business",
    "s6.whov": "Mehmet Yilmaz<br>Plumbing and heating installer<br>Hamburg-Wilhelmsburg",
    "ft.aria": "Legal", "ft.imp": "Legal notice", "ft.ds": "Privacy",
    "ft.demo": "Demo project, fictional client",
    "dock.aria": "Quick contact"
  };

  /* strings rendered by script, both languages */
  var T = {
    de: {
      open: "Jetzt geöffnet · bis {h} Uhr", closed: "Notdienst erreichbar · 24/7",
      from: "ab {v}", travel: "Anfahrt Hamburg-Süd", far: "Zuschlag übriges Hamburg", night: "Notdienst-Zuschlag 50 % auf die Leistung",
      core: "Kerngebiet", outside: "Außerhalb · + 20 €",
      chatLegal: "KI-Assistent · Antworten ohne Gewähr ·", chatLink: "Datenschutz"
    },
    en: {
      open: "Open now · until {h}", closed: "Emergency line open · 24/7",
      from: "from {v}", travel: "Call-out, south Hamburg", far: "Surcharge, rest of Hamburg", night: "Emergency surcharge, 50% of the job",
      core: "Core area", outside: "Outside · + €20",
      chatLegal: "AI assistant · Answers without guarantee ·", chatLink: "Privacy"
    }
  };

  var SVC_NAME = {
    de: { pipe: "Rohrreinigung", tap: "Wasserhahn tauschen", wc: "WC-Spülkasten-Reparatur" },
    en: { pipe: "Drain cleaning", tap: "Tap replacement", wc: "Toilet cistern repair" }
  };

  var ZONES = {
    wilhelmsburg: { name: "Wilhelmsburg", core: true, de: "Elbinsel, zwischen Norderelbe und Süderelbe", en: "Elbe island, between Norderelbe and Süderelbe" },
    veddel: { name: "Veddel", core: true, de: "Elbinsel, direkt an der Norderelbe", en: "Elbe island, right on the Norderelbe" },
    harburg: { name: "Harburg", core: true, de: "Südlich der Süderelbe", en: "South of the Süderelbe" },
    hamm: { name: "Hamm", core: true, de: "Nördlich der Norderelbe", en: "North of the Norderelbe" },
    rothenburgsort: { name: "Rothenburgsort", core: true, de: "Nordufer der Norderelbe", en: "North bank of the Norderelbe" },
    rest: { name: { de: "Übriges Hamburg", en: "Rest of Hamburg" }, core: false, de: "Alle anderen Stadtteile, z. B. Altona", en: "All other districts, e.g. Altona" }
  };

  var DE = {};
  var docDE = { title: document.title, desc: "" };
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) docDE.desc = metaDesc.getAttribute("content");

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function lang() { return document.documentElement.lang === "en" ? "en" : "de"; }

  function money(v) {
    var whole = Math.round(v) === v;
    var n = v.toLocaleString(lang() === "en" ? "en-GB" : "de-DE", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
    return lang() === "en" ? "€" + n : n + " €";
  }

  function captureGerman() {
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(k in DE)) DE[k] = el.innerHTML;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length === 2 && !(p[1] in DE)) DE[p[1]] = el.getAttribute(p[0]);
      });
    });
  }

  function applyI18n() {
    var dict = lang() === "en" ? EN : DE;
    $$("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (typeof v === "string" && el.innerHTML !== v) el.innerHTML = v;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        var v = dict[p[1]];
        if (p.length === 2 && typeof v === "string") el.setAttribute(p[0], v);
      });
    });
    document.title = lang() === "en" ? EN["doc.title"] : docDE.title;
    if (metaDesc) metaDesc.setAttribute("content", lang() === "en" ? EN["doc.desc"] : docDE.desc);
  }

  function setLanguage(next) {
    document.documentElement.lang = next === "en" ? "en" : "de";
    try { localStorage.setItem(STORAGE_KEY, lang()); } catch (e) {}
    applyI18n();
    $$(".lang-btn").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang();
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    renderStatus();
    renderEstimate(false);
    renderZone(activeZone, false);
    if (chat.loaded && chat.module && !chat.dirty) startChat(chat.module);
  }

  /* ================= status pill ================= */

  function renderStatus() {
    var el = $("#status-text");
    if (!el) return;
    var s = openStatus(new Date());
    var t = T[lang()];
    var h = s.open ? (lang() === "en" ? (s.until === 13 ? "1 pm" : "6 pm") : String(s.until)) : "";
    el.textContent = s.open ? t.open.replace("{h}", h) : t.closed;
    $("#status").setAttribute("data-open", s.open ? "1" : "0");
  }

  /* ================= estimator ================= */

  var form = $("#est");

  function picked(name) {
    var el = form ? form.querySelector('input[name="' + name + '"]:checked') : null;
    return el ? el.value : null;
  }

  function renderEstimate(animate) {
    if (!form) return;
    var svc = picked("svc"), zone = picked("zone"), time = picked("time");
    var e = estimate(svc, zone, time);
    var t = T[lang()];
    var rows = [[SVC_NAME[lang()][svc], t.from.replace("{v}", money(e.base)), false], [t.travel, money(e.travel), false]];
    rows.push([t.far, e.far ? "+ " + money(e.far) : "–", !!e.far, !e.far]);
    rows.push([t.night, e.night ? "+ " + money(e.night) : "–", !!e.night, !e.night]);

    var out = $("#est-total");
    out.textContent = t.from.replace("{v}", money(e.total));
    if (animate) {
      out.classList.remove("tick");
      void out.offsetWidth;
      out.classList.add("tick");
    }
    var dl = $("#est-lines");
    dl.textContent = "";
    rows.forEach(function (r) {
      var d = document.createElement("div");
      if (r[2]) d.className = "is-plus";
      if (r[3]) d.className = "is-off";
      var dt = document.createElement("dt"); dt.textContent = r[0];
      var dd = document.createElement("dd"); dd.textContent = r[1];
      d.appendChild(dt); d.appendChild(dd); dl.appendChild(d);
    });
  }

  /* ================= zone map ================= */

  var activeZone = "wilhelmsburg";

  function renderZone(id, animate) {
    var z = ZONES[id];
    if (!z) return;
    activeZone = id;
    var t = T[lang()];
    $$("#zone-list button").forEach(function (b) {
      var on = b.getAttribute("data-zone") === id;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("#map .zone").forEach(function (g) {
      g.classList.toggle("is-on", g.getAttribute("data-zone") === id);
    });
    $("#zc-type").textContent = z.core ? t.core : t.outside;
    $("#zc-name").textContent = typeof z.name === "string" ? z.name : z.name[lang()];
    $("#zc-loc").textContent = z[lang()];
    $("#zc-travel").textContent = z.core
      ? money(TRAVEL)
      : money(TRAVEL) + " + " + money(TRAVEL_REST) + " = " + money(TRAVEL + TRAVEL_REST);
    if (animate) {
      var card = $("#zone-card");
      card.classList.remove("swap");
      void card.offsetWidth;
      card.classList.add("swap");
    }
  }

  function initZones() {
    $$("#zone-list button").forEach(function (b) {
      var id = b.getAttribute("data-zone");
      b.addEventListener("click", function () { renderZone(id, true); });
      b.addEventListener("mouseenter", function () { if (id !== activeZone) renderZone(id, true); });
    });
    $$("#map .zone").forEach(function (g) {
      var id = g.getAttribute("data-zone");
      var go = function () { if (id !== activeZone) renderZone(id, true); };
      g.addEventListener("click", go);
      g.addEventListener("mouseenter", go);
      g.addEventListener("focus", go);
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(); }
      });
    });
  }

  /* ================= FAQ ================= */

  function initFaq() {
    $$("#faq-list button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        $$("#faq-list button").forEach(function (other) {
          other.setAttribute("aria-expanded", "false");
          $("#" + other.getAttribute("aria-controls")).classList.remove("is-open");
        });
        if (!open) {
          btn.setAttribute("aria-expanded", "true");
          $("#" + btn.getAttribute("aria-controls")).classList.add("is-open");
        }
      });
    });
  }

  /* ================= motion ================= */

  function initMotion() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var top = $("#top");
    var onScroll = function () {
      top.classList.toggle("is-scrolled", window.scrollY > 24);
      /* fallback next to the observer: anything at or above the fold is shown */
      if (document.documentElement.classList.contains("motion")) {
        $$(".rv:not(.in)").forEach(function (el) {
          if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (reduce || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("motion");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
    $$(".rv").forEach(function (el) { io.observe(el); });
    /* safety net: never leave content hidden */
    window.addEventListener("load", function () {
      setTimeout(function () {
        $$(".rv:not(.in)").forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight) el.classList.add("in");
        });
      }, 1200);
    });

  }

  /* ================= n8n chat: lazy load (same approach as v1) ================= */

  var chat = { loading: false, loaded: false, app: null, module: null, dirty: false };

  function fixChatHeading() {
    var h = $("#n8n-chat .chat-header h1");
    if (!h) return;
    var p = document.createElement("p");
    p.className = "chat-title";
    p.setAttribute("role", "heading");
    p.setAttribute("aria-level", "2");
    p.textContent = h.textContent;
    h.replaceWith(p);
  }

  function injectChatLegal() {
    var footer = $("#n8n-chat .chat-footer");
    if (!footer) return;
    var legal = footer.querySelector(".chat-legal");
    var t = T[lang()];
    if (!legal) {
      legal = document.createElement("div");
      legal.className = "chat-legal";
      legal.appendChild(document.createElement("span"));
      legal.appendChild(document.createTextNode(" "));
      var a = document.createElement("a");
      a.href = "datenschutz.html";
      legal.appendChild(a);
      footer.appendChild(legal);
    }
    var span = legal.querySelector("span"), link = legal.querySelector("a");
    if (span.textContent !== t.chatLegal) span.textContent = t.chatLegal;
    if (link.textContent !== t.chatLink) link.textContent = t.chatLink;
  }

  function startChat(mod) {
    var target = $("#n8n-chat");
    if (!target || typeof mod.createChat !== "function" || typeof window.buildChatOptions !== "function") return;
    if (chat.app && typeof chat.app.unmount === "function") {
      try { chat.app.unmount(); } catch (e) {}
    }
    target.innerHTML = "";
    chat.module = mod;
    chat.app = mod.createChat(window.buildChatOptions(lang()));
    chat.loaded = true;
    chat.loading = false;
    fixChatHeading();
    injectChatLegal();
  }

  function ensureChat() {
    if (chat.loading || chat.loaded) return;
    if (typeof window.buildChatOptions !== "function") return;
    chat.loading = true;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "vendor/n8n-chat/style.css";
    link.onload = function () {
      import("./vendor/n8n-chat/chat.bundle.es.js")
        .then(startChat)
        .catch(function () { chat.loading = false; });
    };
    link.onerror = function () { chat.loading = false; };
    document.head.appendChild(link);
  }

  function initChat() {
    var target = $("#n8n-chat");
    if (!target) return;
    ["scroll", "click", "touchstart", "keydown", "pointermove"].forEach(function (evt) {
      window.addEventListener(evt, ensureChat, { once: true, passive: true });
    });
    document.addEventListener("input", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("#n8n-chat")) chat.dirty = true;
    }, true);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function () { fixChatHeading(); injectChatLegal(); })
        .observe(target, { childList: true, subtree: true });
    }
    var later = function () {
      setTimeout(function () {
        if ("requestIdleCallback" in window) window.requestIdleCallback(ensureChat, { timeout: 2000 });
        else ensureChat();
      }, 4000);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
  }

  /* ================= init ================= */

  function init() {
    captureGerman();

    if (form) {
      form.addEventListener("change", function () { renderEstimate(true); });
      $$("[data-pick]").forEach(function (b) {
        b.addEventListener("click", function () {
          var input = form.querySelector('input[name="svc"][value="' + b.getAttribute("data-pick") + '"]');
          if (input) { input.checked = true; renderEstimate(true); }
          form.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }
    if ($("#map")) initZones();
    initFaq();

    $$(".lang-btn").forEach(function (b) {
      b.addEventListener("click", function () { setLanguage(b.getAttribute("data-lang")); });
    });

    var stored = "de";
    try { stored = localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "de"; } catch (e) {}
    if (document.body.classList.contains("legal")) {
      initMotion();
      return;
    }
    setLanguage(stored);
    setInterval(renderStatus, 30000);

    initMotion();
    initChat();
  }

  init();
})();
