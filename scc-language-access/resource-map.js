(function () {
  "use strict";

  function t(text, values = {}) {
    if (window.AppI18n) return window.AppI18n.t(text, values);
    return String(text).replace(/\{([A-Za-z_]+)\}/g, (match, key) =>
      Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match);
  }
  function number(value) {
    return window.AppI18n ? window.AppI18n.number(value) : String(value);
  }


  const labels = {
    all: "Choose a language to see its support type",
    listed: "Selected language listed; check the service details",
    request: "Ask about assistance in your selected language",
    information: "Information or materials; spoken help not established",
    undocumented: "Language support not documented"
  };
  const symbols = { all: "•", listed: "✓", request: "?", information: "i", undocumented: "–" };
  const defaultCenter = [37.31, -121.95];
  let map;
  let markerLayer;
  let initialization;
  let latestItems = [];
  let latestLanguage = "all";
  let latestIncludeUndocumented = false;
  let markersById = new Map();
  let locations = new Map();
  let tileProblem = false;
  let summaryText = "";
  let attribution = "";
  let mapUnavailable = false;
  let origin = "";
  const directionLinks = new Map();

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = t(text);
    if (className) node.className = className;
    return node;
  }

  function status(text) {
    const node = document.getElementById("map-summary");
    if (node) node.textContent = t(text);
  }

  function updateStatus() {
    status(summaryText + (tileProblem
      ? " " + t("The map background could not load. Resource details and directions links still work.")
      : ""));
  }

  function validLocation(location) {
    return location && typeof location.service_id === "string" &&
      typeof location.published_address === "string" && location.published_address.length > 0 &&
      Number.isFinite(location.latitude) && Math.abs(location.latitude) <= 90 &&
      Number.isFinite(location.longitude) && Math.abs(location.longitude) <= 180;
  }

  function directionsURL(location, transit) {
    const url = new URL("https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    const locale = window.AppI18n ? AppI18n.getLocale() : "en";
    const mapsLocale = ({ "zh-Hans": "zh-CN", "zh-Hant": "zh-TW" })[locale] || locale;
    // Request the chosen language on the Maps website. A native Maps app may
    // follow its own language settings when it handles this external link.
    url.searchParams.set("hl", mapsLocale);
    // Use the published address, including the suite, instead of an approximate map pin.
    // Omitting travelmode lets the user choose walking, transit, driving or another mode.
    url.searchParams.set("destination", location.published_address);
    if (origin) url.searchParams.set("origin", origin);
    if (transit) url.searchParams.set("travelmode", "transit");
    return url.href;
  }

  function directions(location, transit = false, service) {
    const link = element("a", transit ? "Transit options on Google Maps" : "Get directions", "resource-map-link");
    link.href = directionsURL(location, transit);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.addEventListener("click", event => {
      // Preserve normal new-tab shortcuts and the key-free external fallback.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
          (event.button !== undefined && event.button !== 0)) return;
      if (window.ResourceDirections && ResourceDirections.available() &&
          ResourceDirections.open(location, service, origin, link)) event.preventDefault();
    });
    directionLinks.set(link, { location, transit });
    return link;
  }

  function setOrigin(value) {
    origin = String(value || "").trim();
    // Refresh cards and closed popup links without moving the map or recreating pins.
    for (const [link, entry] of directionLinks) {
      link.href = directionsURL(entry.location, entry.transit);
    }
  }

  function findCard(id) {
    return Array.from(document.querySelectorAll("#results .resource-card"))
      .find(card => card.dataset.serviceId === id);
  }

  function scrollTo(node) {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  }

  function revealCard(id) {
    let card = window.ResourceResults.openResource ? ResourceResults.openResource(id) : findCard(id);
    if (!card && window.ResourceResults.revealResource) card = ResourceResults.revealResource(id);
    if (!card) return;
    for (const other of document.querySelectorAll("#results .resource-card")) {
      other.classList.remove("resource-map-active");
    }
    card.classList.add("resource-map-active");
    const details = card.querySelector("details");
    if (details) details.open = true;
    const focusTarget = card.querySelector(".resource-toggle") || card;
    if (focusTarget === card) card.tabIndex = -1;
    map.closePopup();
    focusTarget.focus({ preventScroll: true });
    scrollTo(card);
  }

  function popup(service, location, kind) {
    const node = element("div", undefined, "resource-map-popup");
    node.dir = window.AppI18n && AppI18n.getLocale() === "fa" ? "rtl" : "ltr";
    const address = element("p", location.published_address, "resource-contact-value");
    address.dir = "ltr";
    address.lang = "en";
    node.append(
      window.ResourceNames ? ResourceNames.heading("h3", service) : element("h3", service.name),
      element("p", labels[kind]),
      address,
      element("p", location.visit_note),
      element("p", "Approximate street-address location; confirm the entrance with the provider.")
    );
    const actions = element("div", undefined, "resource-map-actions");
    const details = element("button", "View resource details", "resource-map-button");
    details.type = "button";
    details.addEventListener("click", () => revealCard(service.id));
    actions.append(details, directions(location, false, service), directions(location, true, service));
    node.append(actions);
    return node;
  }

  function addCardActions(service, location, marker) {
    const card = findCard(service.id);
    if (!card || card.querySelector(".resource-map-actions")) return;
    const actions = element("div", undefined, "resource-map-actions");
    const show = element("button", "Show on map", "resource-map-button");
    show.type = "button";
    show.addEventListener("click", () => {
      map.setView([location.latitude, location.longitude], 15);
      marker.openPopup();
      const container = document.getElementById("resource-map");
      container.focus({ preventScroll: true });
      scrollTo(container);
    });
    actions.append(show, directions(location, false, service), directions(location, true, service));
    const content = card.querySelector(".resource-card-content") || card;
    content.append(actions);
  }

  function attachCardActions(service) {
    const marker = markersById.get(service.id);
    const location = locations.get(service.id);
    if (marker && location) addCardActions(service, location, marker);
  }


  function localizeMapControls() {
    const container = document.getElementById("resource-map");
    for (const [selector, text] of [
      [".leaflet-control-zoom-in", "Zoom in"],
      [".leaflet-control-zoom-out", "Zoom out"],
      [".leaflet-popup-close-button", "Close popup"]
    ]) {
      const node = container.querySelector(selector);
      if (node) {
        node.setAttribute("title", t(text));
        node.setAttribute("aria-label", t(text));
      }
    }
    const next = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' + t("contributors");
    if (attribution !== next) {
      if (attribution) map.attributionControl.removeAttribution(attribution);
      map.attributionControl.addAttribution(next);
      attribution = next;
    }
  }

  function render() {
    if (!map || !markerLayer) {
      if (mapUnavailable) status("Map unavailable. Resource results still work. Please check the map files.");
      return;
    }
    localizeMapControls();
    directionLinks.clear();
    markerLayer.clearLayers();
    markersById = new Map();
    for (const actions of document.querySelectorAll("#results .resource-map-actions")) actions.remove();
    const points = [];
    const seen = new Set();
    let total = 0;
    for (const service of latestItems) {
      if (seen.has(service.id)) continue;
      seen.add(service.id);
      const kind = window.ResourceResults.resultKind(service, latestLanguage, latestIncludeUndocumented);
      if (!kind) continue;
      total++;
      const location = locations.get(service.id);
      if (!location) continue;
      const point = [location.latitude, location.longitude];
      const icon = window.L.divIcon({
        className: "resource-map-marker resource-map-marker-" + kind,
        html: '<span aria-hidden="true">' + symbols[kind] + '</span>',
        iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -18]
      });
      const marker = window.L.marker(point, {
        icon, keyboard: true, riseOnHover: true,
        title: (window.ResourceNames ? ResourceNames.accessibleTitle(service) : t(service.name)) + ". " + t(labels[kind]),
        alt: window.ResourceNames ? ResourceNames.accessibleTitle(service) : t(service.name)
      }).bindPopup(popup(service, location, kind), { maxWidth: 300 }).addTo(markerLayer);
      markersById.set(service.id, marker);
      points.push(point);
      addCardActions(service, location, marker);
    }
    if (points.length === 1) map.setView(points[0], 14);
    else if (points.length > 1) map.fitBounds(points, { padding: [30, 30], maxZoom: 14 });
    else map.setView(defaultCenter, 9);

    if (!total) {
      summaryText = t("No resources match these filters. Clear the search or try different filters.");
    } else if (!points.length) {
      summaryText = t("None of the {total} matching resources has a mapped public location yet. Use the resource details below for phone, online or other access options.", { total: number(total) });
    } else {
      summaryText = t("{mapped} of {total} matching resources have mapped public contact locations.", {
        mapped: number(points.length), total: number(total)
      }) + " " + (total > points.length ? t("Other resources remain in the list below.") + " " : "") +
        t("Check appointment, enrollment and service-area requirements before visiting.");
    }
    updateStatus();
  }

  async function start() {
    if (!document.getElementById("resource-map")) {
      throw new Error("Missing the resource-map section in index.html.");
    }
    if (!window.L) throw new Error("Leaflet did not load; check the vendor/leaflet folder and script order.");
    if (!window.ResourceResults) throw new Error("resource-results.js must load before resource-map.js.");
    const response = await fetch("data/locations.json?v=20261024-5", { cache: "no-cache" });
    if (!response.ok) throw new Error("Could not open data/locations.json (" + response.status + ").");
    const data = await response.json();
    if (!Array.isArray(data.locations)) throw new Error("locations.json needs a locations array.");
    const entries = data.locations;
    if (!entries.every(validLocation)) throw new Error("A map location has invalid coordinates or an address.");
    locations = new Map(entries.map(location => [location.service_id, location]));
    if (locations.size !== entries.length) throw new Error("A service has duplicate map locations.");
    map = window.L.map("resource-map", { scrollWheelZoom: false }).setView(defaultCenter, 9);
    const tiles = window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: ""
    });
    tiles.on("tileerror", () => { tileProblem = true; updateStatus(); });
    tiles.addTo(map);
    markerLayer = window.L.layerGroup().addTo(map);
    map.on("popupopen", localizeMapControls);
    render();
    return true;
  }

  function init() {
    if (!initialization) {
      status("Loading public service locations…");
      initialization = start().catch(error => {
        mapUnavailable = true;
        status(t("Map unavailable. Resource results still work. Please check the map files."));
        console.warn("Resource map:", error.message);
        return false;
      });
    }
    return initialization;
  }

  function update(items, language, includeUndocumented = false) {
    latestItems = Array.isArray(items) ? items.slice() : [];
    latestLanguage = language || "all";
    latestIncludeUndocumented = Boolean(includeUndocumented);
    render();
  }

  window.ResourceMap = Object.freeze({ init, update, setOrigin, attachCardActions });
})();
