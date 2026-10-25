(function () {
  "use strict";
  const available = new Set([
    "zh-Hans", "zh-Hant", "fil", "fr", "de", "hi", "it", "ja", "ko", "fa", "ru", "es", "vi"
  ]);
  const cache = new Map();
  const interfaceLocales = Object.freeze([
    "en", "zh-Hans", "zh-Hant", "fil", "fr", "de", "hi",
    "it", "ja", "ko", "fa", "ru", "es", "vi"
  ]);
  const displayNames = new Map();
  const nativeNames = {
    en: "English", "zh-Hans": "简体中文", "zh-Hant": "繁體中文", fil: "Filipino",
    fr: "Français", de: "Deutsch", hi: "हिंदी", it: "Italiano", ja: "日本語",
    ko: "한국어", fa: "فارسی", ru: "Русский", es: "Español", vi: "Tiếng Việt"
  };
  const englishNames = {
    en: "English", cmn: "Mandarin Chinese", yue: "Cantonese Chinese",
    tl: "Filipino / Tagalog", fr: "French", de: "German", hi: "Hindi",
    it: "Italian", ja: "Japanese", ko: "Korean", fa: "Persian / Farsi",
    ru: "Russian", es: "Spanish", vi: "Vietnamese",
    zh: "Chinese (spoken variety or written script not specified)",
    "zh-Hans": "Chinese (Simplified)", "zh-Hant": "Chinese (Traditional)",
    ur: "Urdu", pa: "Punjabi", ar: "Arabic", tr: "Turkish", to: "Tongan",
    pt: "Portuguese", my: "Burmese", prs: "Dari", ps: "Pashto"
  };
  const failureNotices = {
    "zh-Hans": "无法加载简体中文翻译。内容暂以英语显示。",
    "zh-Hant": "無法載入繁體中文翻譯。內容暫以英語顯示。",
    fil: "Hindi ma-load ang salin sa Filipino. Ingles muna ang ipinapakita.",
    de: "Die deutsche Übersetzung konnte nicht geladen werden. Die Inhalte werden auf Englisch angezeigt.",
    it: "Impossibile caricare la traduzione italiana. I contenuti sono mostrati in inglese.",
    ja: "日本語訳を読み込めませんでした。内容は英語で表示されています。",
    ko: "한국어 번역을 불러오지 못했습니다. 내용은 영어로 표시됩니다.",
    fa: "ترجمهٔ فارسی بارگیری نشد. محتوا فعلاً به انگلیسی نمایش داده می‌شود.",
    ru: "Не удалось загрузить русский перевод. Содержимое показано на английском.",
    es: "No se pudo cargar la traducción al español. El contenido se muestra en inglés.",
    vi: "Không tải được bản dịch tiếng Việt. Nội dung đang được hiển thị bằng tiếng Anh.",
    hi: "हिंदी अनुवाद लोड नहीं हो सका। अभी पृष्ठ अंग्रेज़ी में दिख रहा है।",
    fr: "La traduction française n’a pas pu être chargée. La page est affichée en anglais."
  };
  let locale = "en";
  let requestedLocale = "en";
  let dictionary = {};
  let organizationNames = {};
  let request = 0;

  function t(text, values = {}) {
    if (text === undefined || text === null) return "";
    const key = String(text);
    const extra = window.ResourceSearch ? ResourceSearch.translation(key, locale) : "";
    const translated = dictionary[key] || extra || key;
    return translated.replace(/\{([A-Za-z_]+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(values, name)
        ? (locale === "fa" && name === "phone" ? "\u2066" + String(values[name]) + "\u2069" : String(values[name]))
        : match
    );
  }

  function number(value) {
    return new Intl.NumberFormat(locale).format(value);
  }

  function date(value) {
    const parsed = new Date(value + "T12:00:00Z");
    if (!Number.isFinite(parsed.getTime())) return value;
    return new Intl.DateTimeFormat(locale, {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC"
    }).format(parsed);
  }

  function apply() {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
    document.title = "Lingua Link — " + t("Find help in your language");
    const description = document.getElementById("site-description");
    if (description) description.setAttribute("content", t("Explore language support at services in Santa Clara County."));
    for (const node of document.querySelectorAll("[data-i18n]")) {
      node.textContent = t(node.dataset.i18n);
    }
    for (const node of document.querySelectorAll("[data-i18n-aria-label]")) {
      node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
    }
    for (const node of document.querySelectorAll("[data-language-name]")) {
      node.textContent = displayLanguageName(node.dataset.languageName, requestedLocale);
      node.lang = requestedLocale;
      node.dir = requestedLocale === "fa" ? "rtl" : "ltr";
    }
  }

  function displayLanguageName(code, displayLocale = requestedLocale) {
    const target = code === "tl" ? "fil" : code;
    try {
      if (!displayNames.has(displayLocale)) {
        displayNames.set(displayLocale, new Intl.DisplayNames([displayLocale], {
          type: "language", fallback: "none"
        }));
      }
      return displayNames.get(displayLocale).of(target) || nativeNames[target] || englishNames[code] || code;
    } catch {
      return nativeNames[target] || englishNames[code] || code;
    }
  }

  function languageName(code) {
    if (interfaceLocales.includes(code)) return displayLanguageName(code, locale);
    return t(englishNames[code] || code);
  }

  function organizationName(value) {
    const original = String(value || "");
    return organizationNames[original] || original;
  }

  function serviceLanguage(code, spokenChinese = "zh") {
    if (code === "zh-Hans" || code === "zh-Hant") {
      return ["zh", "cmn", "yue"].includes(spokenChinese) ? spokenChinese : "zh";
    }
    return code === "fil" ? "tl" : code;
  }

  async function setLanguage(code) {
    const ticket = ++request;
    code = code === "all" ? "en" : code === "tl" ? "fil" : code;
    if (!interfaceLocales.includes(code)) code = "en";
    let nextLocale = "en";
    let nextDictionary = {};
    let nextOrganizationNames = {};
    let notice = failureNotices[code] || "";
    if (available.has(code)) {
      try {
        if (!cache.has(code)) {
          const loading = fetch("data/locales/" + code + ".json?v=20261024-5", { cache: "no-cache" }).then(async response => {
            if (!response.ok) throw new Error("Translation file HTTP " + response.status);
            const data = await response.json();
            if (data.locale !== code || !data.texts || typeof data.texts !== "object") {
              throw new Error("Invalid translation pack for " + code);
            }
            return data;
          }).catch(error => { cache.delete(code); throw error; });
          cache.set(code, loading);
        }
        const pack = await cache.get(code);
        nextDictionary = pack.texts;
        nextOrganizationNames = pack.organization_names || {};
        nextLocale = code;
        notice = "";
      } catch (error) {
        console.warn("Translation:", error.message);
      }
    }
    // An earlier fetch must never undo a more recent language selection.
    if (ticket !== request) return false;
    requestedLocale = code;
    locale = nextLocale;
    dictionary = nextDictionary;
    organizationNames = nextOrganizationNames;
    apply();
    const status = document.getElementById("translation-status");
    if (status) {
      status.textContent = notice;
      status.hidden = !notice;
      status.lang = code;
      status.dir = code === "fa" ? "rtl" : "ltr";
    }
    return true;
  }

  window.AppI18n = Object.freeze({ t, number, date, apply, languageName, displayLanguageName,
    serviceLanguage, setLanguage, interfaceLocales, organizationName,
    getLocale: () => locale, getSelectedLocale: () => requestedLocale });
})();
