/* Optional in-page Google Maps directions. No Google request until explicit use.
 * Requires your own website/API-restricted Maps Embed API key in app-config.js.
 */
(function () {
  "use strict";
  const dialog = document.getElementById("resource-directions");
  const form = document.getElementById("directions-form");
  const input = document.getElementById("directions-origin");
  const mode = document.getElementById("directions-mode");
  const frame = document.getElementById("directions-frame");
  const error = document.getElementById("directions-error");
  const external = document.getElementById("directions-external");
  const close = document.getElementById("directions-close");
  if (!dialog || !form || !input || !mode || !frame || !external || !close || !error) return;
  const modes = new Set(["transit", "walking", "driving", "bicycling"]);
  let activeLocation;
  let trigger;
  const t = text => window.AppI18n ? AppI18n.t(text) : text;

  function key() {
    const value = window.AppConfig && window.AppConfig.googleMapsEmbedKey;
    return typeof value === "string" ? value.trim() : "";
  }

  function available() {
    return Boolean(key()) && typeof dialog.showModal === "function";
  }

  function mapsLanguage() {
    const code = window.AppI18n ? AppI18n.getLocale() : "en";
    return ({ "zh-Hans": "zh-CN", "zh-Hant": "zh-TW" })[code] || code;
  }

  function externalURL(origin) {
    const url = new URL("https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    url.searchParams.set("hl", mapsLanguage());
    url.searchParams.set("destination", activeLocation.published_address);
    if (origin) url.searchParams.set("origin", origin);
    url.searchParams.set("travelmode", modes.has(mode.value) ? mode.value : "transit");
    return url.href;
  }

  function unloadFrame() {
    frame.removeAttribute("src");
    frame.hidden = true;
  }

  function readOrigin() {
    const value = input.value.trim();
    if (value.length > 160) {
      error.textContent = t("Use 160 characters or fewer for the starting point.");
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return null;
    }
    error.textContent = "";
    input.setAttribute("aria-invalid", "false");
    return value;
  }

  function loadRoute(origin) {
    external.href = externalURL(origin);
    if (!origin) {
      unloadFrame();
      document.getElementById("directions-hint").hidden = false;
      return;
    }
    const url = new URL("https://www.google.com/maps/embed/v1/directions");
    url.searchParams.set("key", key());
    url.searchParams.set("origin", origin);
    url.searchParams.set("destination", activeLocation.published_address);
    url.searchParams.set("mode", modes.has(mode.value) ? mode.value : "transit");
    url.searchParams.set("language", mapsLanguage());
    frame.title = t("Get directions") + " — " + activeLocation.published_address;
    frame.hidden = false;
    frame.setAttribute("src", url.href);
    document.getElementById("directions-hint").hidden = true;
  }

  function open(location, service, origin, link) {
    if (!available() || !location || !location.published_address) return false;
    activeLocation = location;
    trigger = link;
    input.value = String(origin || "");
    input.setAttribute("aria-invalid", "false");
    mode.value = "transit";
    error.textContent = "";
    const name = document.getElementById("directions-resource-name");
    name.replaceChildren();
    if (service && window.ResourceNames) name.append(ResourceNames.heading("p", service, { alwaysOriginal: true }));
    document.getElementById("directions-destination").textContent = location.published_address;
    unloadFrame();
    dialog.showModal();
    loadRoute(input.value.trim());
    if (!input.value.trim()) input.focus();
    return true;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const next = readOrigin();
    if (next === null || !activeLocation) return;
    input.value = next;
    // Reuse the existing starting-point controller so all other card links
    // receive the same origin; no origin is persisted to local storage.
    const journeyInput = document.getElementById("journey-origin");
    const journeyForm = document.getElementById("journey-form");
    if (journeyInput && journeyForm) {
      journeyInput.value = next;
      journeyForm.requestSubmit();
    } else if (window.ResourceMap) {
      ResourceMap.setOrigin(next);
    }
    loadRoute(next);
    if (!next) input.focus();
  });

  external.addEventListener("click", event => {
    const next = readOrigin();
    if (next === null) { event.preventDefault(); return; }
    external.href = externalURL(next);
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    unloadFrame();
    activeLocation = null;
    if (trigger && trigger.isConnected !== false && typeof trigger.focus === "function") trigger.focus();
    trigger = null;
  });

  window.ResourceDirections = Object.freeze({ available, open });
})();
