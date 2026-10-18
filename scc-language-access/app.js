const form = document.getElementById("search-form");
const summary = document.getElementById("selection-summary");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const chosenLanguage =
    document.querySelector('input[name="service-language"]:checked').value;

  const chosenCategory =
    document.getElementById("category").value;

  const chosenCity =
    document.getElementById("city").value;

  const matches = services.filter(function (service) {
    const languageMatches =
      matchesLanguage(service, chosenLanguage);

    const categoryMatches =
      chosenCategory === "all" ||
      service.category === chosenCategory;

    const cityMatches =
      chosenCity === "all" ||
      service.city === chosenCity;

    return languageMatches && categoryMatches && cityMatches;
  });

  renderServices(matches);

  summary.textContent = `Matching resources: ${matches.length}`;

  if (matches.length === 0) {
    summary.textContent =
      "No documented matches in this pilot collection.";
  }
});

let services = [];

async function loadServices() {
  try {
    const response = await fetch("data/services.json");

    if (!response.ok) {
      throw new Error(`Could not open services.json (${response.status})`);
    }

    const data = await response.json();
    services = data.services;
    renderServices(services);

    summary.textContent = `${services.length} resources loaded.`;
  } catch (error) {
    summary.textContent = `Loading problem: ${error.message}`;
  }
}

loadServices();

function renderServices(items) {
  const results = document.getElementById("results");
  results.replaceChildren();

  for (const service of items) {
    const card = document.createElement("article");
    card.className = "resource-card";

    const title = document.createElement("h2");
    title.textContent = service.name;

    const description = document.createElement("p");
    description.textContent = service.summary;

    const city = document.createElement("p");
    city.textContent = `City: ${service.city}`;

    const eligibility = document.createElement("p");
    eligibility.textContent = service.eligibility_note;

    const link = document.createElement("a");
    link.href = service.service_url;
    link.textContent = "Official service information";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.append(title, description, city, eligibility, link);
    results.appendChild(card);
  }
}

function matchesLanguage(service, chosenLanguage) {
  if (chosenLanguage === "all") {
    return true;
  }

  for (const support of service.language_support) {
    const allowedType =
      support.mode === "staff_or_volunteers" ||
      support.mode === "listed_method_unspecified";

    const languageIsListed =
      support.languages.includes(chosenLanguage);

    if (allowedType && languageIsListed) {
      return true;
    }
  }

  return false;
}

form.addEventListener("change", function (event) {
  if (event.target.name === "service-language") {
    form.requestSubmit();
  }
});