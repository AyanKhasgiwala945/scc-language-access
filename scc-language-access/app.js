/* AI-assisted integration update; the service filtering remains explicit for student review. */
const form = document.getElementById("search-form");
const summary = document.getElementById("selection-summary");
let services = [];
let serviceData;
let searchRequest = 0;
let loadProblem = false;
const loadProblemText = "Resources could not load. Refresh the page and check the data file.";

addEventListener("submit", async function (event) {
  event.preventDefault();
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

  if (supportSelect.disabled) {
    supportSelect.value = "all";
  }

  const chosenSupportType = supportSelect.value;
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
    const languageMatches = ResourceResults.canShow(service, chosenLanguage);
    const categoryMatches = chosenCategory === "all" || service.category === chosenCategory;
    const cityMatches = chosenCity === "all" || service.city === chosenCity;
    const supportMatches = matchesSupportType(service, chosenLanguage, chosenSupportType);

    return languageMatches && categoryMatches && cityMatches && supportMatches;
  });
  const result = ResourceResults.render(matches, chosenLanguage);
  summary.textContent = result.summary;
  if (window.ResourceMap) ResourceMap.update(matches, chosenLanguage);
  else {
    const text = "Map unavailable. Resource results still work. Please check the map files.";
    document.getElementById("map-summary").textContent = window.AppI18n ? AppI18n.t(text) : text;
  }
});

form.addEventListener("change", function (event) {
  if (
    event.target.name === "service-language" ||
    event.target.id === "category" ||
    event.target.id === "city" ||
    event.target.id === "spoken-chinese" ||
    event.target.id === "support-type"
  ) {
    form.requestSubmit();
  }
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
    const response = await fetch("data/services.json");
    if (!response.ok) throw new Error("Could not open services.json (" + response.status + ").");
    const data = await response.json();
    if (!Array.isArray(data.services) || !data.categories) throw new Error("Invalid service data.");
    if (!window.ResourceResults) throw new Error("resource-results.js did not load.");
    services = data.services;
    serviceData = data;
    ResourceResults.setData(data);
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

loadServices();

function matchesSupportType(service, language, supportType) {
  if (supportType === "all" || language === "all") {
    return true;
  }

  const actualType = ResourceResults.classify(service, language);

  return actualType === supportType;
}
