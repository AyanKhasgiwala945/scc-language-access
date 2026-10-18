const form = document.getElementById("search-form");
const summary = document.getElementById("selection-summary");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const language = document.getElementById("service-language");
  const category = document.getElementById("category");
  const city = document.getElementById("city");

  const languageName = language.selectedOptions[0].textContent;
  const categoryName = category.selectedOptions[0].textContent;
  const cityName = city.selectedOptions[0].textContent;

  summary.textContent =
    `${languageName} • ${categoryName} • ${cityName}`;
});