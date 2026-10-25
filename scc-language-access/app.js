const form = document.getElementById("search-form");
const summary = document.getElementById("selection-summary");
const nameInput = document.getElementById("resource-query");
const clearNameButton = document.getElementById("clear-resource-query");
let services = [];
let serviceData;
let searchRequest = 0;
let loadProblem = false;
let nameSearchTimer;
let composingName = false;
const loadProblemText = "Resources could not load. Refresh the page and check the data file.";

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  if (composingName) return;
  clearTimeout(nameSearchTimer);
  const ticket = ++searchRequest;
  const chosenInterface = document.querySelector('input[name="service-language"]:checked').value;
  const chinesePicker = document.getElementById("chinese-support-filter");
  chinesePicker.hidden = chosenInterface !== "zh-Hans" && chosenInterface !== "zh-Hant";
  const chosenLanguage = window.AppI18n
    ? AppI18n.serviceLanguage(chosenInterface, document.getElementById("spoken-chinese").value)
    : chosenInterface === "fil" ? "tl" : chosenInterface === "zh-Hans" || chosenInterface === "zh-Hant" ? "zh" : chosenInterface;
  const chosenCategory = document.getElementById("category").value;
  const chosenCity = document.getElementById("city").value;
  const supportSelect = document.getElementById("support-type");
  supportSelect.disabled = chosenLanguage === "all";
  if (supportSelect.disabled) supportSelect.value = "all";
  const chosenSupportType = supportSelect.value;
  const undocumentedInput = document.getElementById("include-undocumented");
  if (undocumentedInput) undocumentedInput.disabled = chosenLanguage === "all";
  const includeUndocumented = chosenLanguage !== "all" && Boolean(undocumentedInput && undocumentedInput.checked);
  const chosenNameQuery = nameInput.value;
  clearNameButton.disabled = chosenNameQuery.length === 0;

  if (window.AppI18n) {
    const applied = await AppI18n.setLanguage(chosenInterface);
    if (!applied || ticket !== searchRequest) return;
  }
  if (window.ResourceJourney) ResourceJourney.refresh();
  if (!serviceData) {
    if (loadProblem) summary.textContent = window.AppI18n ? AppI18n.t(loadProblemText) : loadProblemText;
    return;
  }
  populateFilters(serviceData);
  const matches = services.filter(function (service) {
    const languageMatches = ResourceResults.canShow(service, chosenLanguage, includeUndocumented);
    const categoryMatches = chosenCategory === "all" || service.category === chosenCategory;
    const cityMatches = chosenCity === "all" || service.city === chosenCity;
    const supportMatches = matchesSupportType(service, chosenLanguage, chosenSupportType);
    const nameMatches = matchesResourceName(service, chosenNameQuery);
    return languageMatches && categoryMatches && cityMatches && supportMatches && nameMatches;
  });
  const result = ResourceResults.render(matches, chosenLanguage, includeUndocumented);
  summary.textContent = result.summary;
  if (window.ResourceMap) ResourceMap.update(matches, chosenLanguage, includeUndocumented);
  else {
    const text = "Map unavailable. Resource results still work. Please check the map files.";
    document.getElementById("map-summary").textContent = window.AppI18n ? AppI18n.t(text) : text;
  }
  // A deliberate Find resources action moves to the list. Automatic updates
  // while typing or choosing a language keep the user's place in the controls.
  if (event.submitter && event.submitter.id === "find-resources") {
    const resultsRegion = document.getElementById("resource-list");
    if (resultsRegion) {
      resultsRegion.focus({ preventScroll: true });
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      resultsRegion.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }
});

form.addEventListener("change", function (event) {
  if (event.target.name === "service-language" ||
      event.target.id === "category" || event.target.id === "city" ||
      event.target.id === "spoken-chinese" || event.target.id === "support-type" ||
      event.target.id === "include-undocumented") {
    form.requestSubmit();
  }
});

function queueNameSearch() {
  clearTimeout(nameSearchTimer);
  nameSearchTimer = setTimeout(function () {
    form.requestSubmit();
  }, 200);
}

form.addEventListener("input", function (event) {
  if (event.target !== nameInput) return;
  clearNameButton.disabled = nameInput.value.length === 0;
  if (event.isComposing || composingName) return;
  queueNameSearch();
});

form.addEventListener("compositionstart", function (event) {
  if (event.target !== nameInput) return;
  composingName = true;
  clearTimeout(nameSearchTimer);
});

form.addEventListener("compositionend", function (event) {
  if (event.target !== nameInput) return;
  composingName = false;
  clearNameButton.disabled = nameInput.value.length === 0;
  queueNameSearch();
});

clearNameButton.addEventListener("click", function () {
  clearTimeout(nameSearchTimer);
  composingName = false;
  nameInput.value = "";
  clearNameButton.disabled = true;
  nameInput.focus();
  return form.requestSubmit();
});

function populateFilters(data) {
  const t = window.AppI18n ? AppI18n.t : text => text;
  const category = document.getElementById("category");
  const city = document.getElementById("city");
  const selectedCategory = category.value || "all";
  const selectedCity = city.value || "all";
  category.replaceChildren(new Option(t("All services"), "all"));
  for (const [value, label] of Object.entries(data.categories)) {
    category.add(new Option(t(label), value));
  }
  city.replaceChildren(new Option(t("All locations"), "all"));
  for (const value of [...new Set(data.services.map(service => service.city))].sort()) {
    city.add(new Option(t(value), value));
  }
  category.value = Array.from(category.options).some(option => option.value === selectedCategory)
    ? selectedCategory : "all";
  city.value = Array.from(city.options).some(option => option.value === selectedCity)
    ? selectedCity : "all";
}

async function loadServices() {
  try {
    const response = await fetch("data/services.json?v=20261024-5", { cache: "no-cache" });
    if (!response.ok) throw new Error("Could not open services.json (" + response.status + ").");
    const data = await response.json();
    if (!Array.isArray(data.services) || !data.categories) throw new Error("Invalid service data.");
    if (!window.ResourceResults) throw new Error("resource-results.js did not load.");
    services = data.services;
    serviceData = data;
    ResourceResults.setData(data);
    if (window.ResourceSearch) ResourceSearch.setData(data);
    populateFilters(data);
    if (window.ResourceMap) ResourceMap.init();
    else document.getElementById("map-summary").textContent = "Map unavailable. Check resource-map.js.";
    form.requestSubmit();
  } catch (error) {
    loadProblem = true;
    summary.textContent = window.AppI18n ? AppI18n.t(loadProblemText) : loadProblemText;
    console.error("Resources:", error);
  }
}

function matchesSupportType(service, language, supportType) {
  if (supportType === "all" || language === "all") return true;
  return ResourceResults.classify(service, language) === supportType;
}

function matchesResourceName(service, query) {
  if (window.ResourceSearch) return ResourceSearch.matches(service, query);
  const locale = window.AppI18n ? AppI18n.getLocale() : "en";
  function normalizeName(value) {
    return String(value == null ? "" : value)
      .normalize("NFC")
      .trim()
      .replace(/\s+/gu, " ")
      .toLocaleLowerCase(locale);
  }
  const wanted = normalizeName(query);
  if (!wanted) return true;
  const originalName = String(service.name || "");
  const displayedName = window.AppI18n ? AppI18n.t(originalName) : originalName;
  return normalizeName(originalName).includes(wanted) ||
    normalizeName(displayedName).includes(wanted);
}

loadServices();
