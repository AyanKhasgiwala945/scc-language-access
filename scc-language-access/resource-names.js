/* Local-script name labels with the published name retained for recognition. */
(function () {
  "use strict";

  function parts(service, options = {}) {
    const originalTitle = String(service.name || "");
    const originalName = originalTitle.split(" — ", 1)[0];
    const i18n = window.AppI18n;
    const locale = i18n ? i18n.getLocale() : "en";
    const translatedTitle = i18n ? i18n.t(originalTitle) : originalTitle;
    // Locale packs contain complete, explicit resource headings. Do not try
    // to infer whether part of a translated sentence is still an English name.
    const title = translatedTitle;
    // Keep program names as well as provider names recognizable in the
    // published-language row (e.g. AACI — Asian Women's Home).
    const originalLabel = locale === "en" ? originalName : originalTitle;
    return {
      title,
      originalName,
      originalTitle,
      originalLabel,
      locale,
      showOriginal: Boolean(options.alwaysOriginal) || (locale !== "en" && title !== originalTitle)
    };
  }

  function heading(tag, service, options = {}) {
    const label = parts(service, options);
    const node = document.createElement(tag);
    const local = document.createElement("span");
    local.className = "resource-name-local";
    local.textContent = label.title;
    local.lang = label.locale;
    local.dir = label.locale === "fa" ? "rtl" : "auto";
    node.append(local);
    if (label.showOriginal) {
      const original = document.createElement("small");
      original.className = "resource-name-original";
      original.textContent = label.originalLabel;
      original.lang = "en";
      original.dir = "ltr";
      original.setAttribute("translate", "no");
      node.append(document.createTextNode("\n"), original);
    }
    return node;
  }

  function accessibleTitle(service) {
    const label = parts(service);
    return label.title + (label.showOriginal ? " (" + label.originalLabel + ")" : "");
  }

  window.ResourceNames = Object.freeze({ parts, heading, accessibleTitle });
})();
