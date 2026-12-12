/* ============================================================
   Yilmaz Sanitär & Heizung – n8n Chat-Konfiguration
   ------------------------------------------------------------
   NUR diese eine Zeile ändern, sobald der n8n-Workflow
   veröffentlicht ist:
   ============================================================ */
const CHAT_WEBHOOK_URL = "https://andriib.app.n8n.cloud/webhook/c9d38e1c-55a1-492e-98b5-ccbc7b580eed/chat";

(function () {
  "use strict";

  var INITIAL_MESSAGE = {
    de: "Hallo! Ich bin der KI-Assistent von Yilmaz Sanitär – kein Mensch. Ich beantworte Fragen zu Preisen, Einsatzgebiet und Notdienst. Im Notfall rufen Sie bitte sofort an: +49 40 000000.",
    en: "Hello! I am the AI assistant from Yilmaz Sanitär – not a human. I answer questions about prices, the service area and emergency service. In an emergency, please call immediately: +49 40 000000."
  };

  var UI_TEXT = {
    de: {
      title: "Yilmaz Sanitär · KI-Assistent",
      subtitle: "Fragen zu Preisen, Einsatzgebiet & Notdienst",
      footer: "",
      getStarted: "Neue Unterhaltung",
      inputPlaceholder: "Ihre Frage …",
      closeButtonTooltip: "Chat schließen",
      repostButton: "Nachricht erneut senden",
      reuseButton: "Nachricht übernehmen"
    },
    en: {
      title: "Yilmaz Sanitär · AI assistant",
      subtitle: "Questions about prices, service area & emergencies",
      footer: "",
      getStarted: "New conversation",
      inputPlaceholder: "Your question …",
      closeButtonTooltip: "Close chat",
      repostButton: "Resend message",
      reuseButton: "Reuse message"
    }
  };

  window.buildChatOptions = function (lang) {
    var l = lang === "en" ? "en" : "de";
    return {
      webhookUrl: CHAT_WEBHOOK_URL,
      webhookConfig: { method: "POST", headers: {} },
      target: "#n8n-chat",
      mode: "window",
      showWelcomeScreen: false,
      loadPreviousSession: false,
      defaultLanguage: l,
      initialMessages: [INITIAL_MESSAGE[l]],
      i18n: {
        de: UI_TEXT.de,
        en: UI_TEXT.en
      },
      enableStreaming: false
    };
  };
})();
