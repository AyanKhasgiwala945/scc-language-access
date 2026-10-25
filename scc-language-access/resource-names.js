/* Local-script name labels with the published name retained for recognition. */
(function () {
  "use strict";

  function parts(service) {
    const originalTitle = String(service.name || "");
    const originalName = originalTitle.split(" — ", 1)[0];
    const i18n = window.AppI18n;
    const locale = i18n ? i18n.getLocale() : "en";
    const translatedTitle = i18n ? i18n.t(originalTitle) : originalTitle;
    const localName = i18n && i18n.organizationName
      ? i18n.organizationName(originalName) : originalName;
    // Existing, fully localized titles take precedence. Replace the published
    // name only when it is still the exact prefix of the translated title.
    const title = locale !== "en" && translatedTitle.startsWith(originalName)
      ? localName + translatedTitle.slice(originalName.length)
      : translatedTitle;
    return {
      title,
      originalName,
      locale,
      showOriginal: locale !== "en" && !title.includes(originalName)
    };
  }

  function heading(tag, service) {
    const label = parts(service);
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
      original.textContent = label.originalName;
      original.lang = "en";
      original.dir = "ltr";
      original.setAttribute("translate", "no");
      node.append(document.createTextNode("\n"), original);
    }
    return node;
  }

  function accessibleTitle(service) {
    const label = parts(service);
    return label.title + (label.showOriginal ? " (" + label.originalName + ")" : "");
  }

  window.ResourceNames = Object.freeze({ parts, heading, accessibleTitle });
})();
