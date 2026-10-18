# Add the resource map

This adds a map to the app you already have. Keep your current index.html, styles.css, app.js, resource-results.js and data/services.json.

## 1. Copy the new files

Extract Resource_Map_Helper.zip. Open its Resource_Map_Helper folder. Copy its contents into your existing scc-language-access folder, next to app.js. Merge the data folder with your existing data folder. This package does not contain services.json and does not replace it.

You should have these paths:

```text
scc-language-access/resource-map.js
scc-language-access/resource-map.css
scc-language-access/data/locations.json
scc-language-access/vendor/leaflet/leaflet.js
scc-language-access/vendor/leaflet/leaflet.css
scc-language-access/vendor/leaflet/LICENSE
```

Keep the vendor folder's other files too.

## 2. Update the links and scripts in index.html

Inside <head>, replace your current styles.css, resource-results.js and app.js tags with this block. Leave the title and meta tags in place. Include each file only once.

```html
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="vendor/leaflet/leaflet.css">
<link rel="stylesheet" href="resource-map.css">
<script src="vendor/leaflet/leaflet.js" defer></script>
<script src="resource-results.js" defer></script>
<script src="resource-map.js" defer></script>
<script src="app.js" defer></script>
```

## 3. Add the map section

In index.html, find this existing line near the bottom of <main>:

```html
<section id="results" aria-label="Resources"></section>
```

Paste the following immediately ABOVE that line. Keep the results section as well.

```html
<section class="resource-map-section" aria-labelledby="map-heading">
  <h2 id="map-heading">Resource locations</h2>
  <p id="map-summary" role="status">Loading public service locations…</p>
  <div id="resource-map" tabindex="0"
       aria-label="Map of matching public resource locations"></div>
  <ul class="resource-map-legend" aria-label="Map symbols">
    <li><span class="resource-map-symbol" aria-hidden="true">•</span>All languages view</li>
    <li><span class="resource-map-symbol resource-map-marker-listed" aria-hidden="true">✓</span>Language listed</li>
    <li><span class="resource-map-symbol resource-map-marker-request" aria-hidden="true">?</span>Ask about language help</li>
    <li><span class="resource-map-symbol resource-map-marker-information" aria-hidden="true">i</span>Information or materials</li>
  </ul>
  <p>Pins mark approximate public contact addresses. Check the resource details before visiting.</p>
</section>
```

## 4. Connect it in app.js

Inside loadServices(), find:

```js
ResourceResults.setData(data);
populateFilters(data);
form.requestSubmit();
```

Add the map initialization line so that this becomes:

```js
ResourceResults.setData(data);
populateFilters(data);
ResourceMap.init();
form.requestSubmit();
```

Inside the form's submit handler, find:

```js
const result = ResourceResults.render(matches, chosenLanguage);
summary.textContent = result.summary;
```

Add one line immediately after it:

```js
ResourceMap.update(matches, chosenLanguage);
```

Do not add await before ResourceMap.init(). The results should work while the map loads.

## 5. Make all three filters update immediately

Find your existing form.addEventListener("change", ...) block that currently checks only service-language. Replace that WHOLE change-listener block with:

```js
form.addEventListener("change", function (event) {
  if (
    event.target.name === "service-language" ||
    event.target.id === "category" ||
    event.target.id === "city"
  ) {
    form.requestSubmit();
  }
});
```

Keep the submit listener and the rest of app.js.

## 6. Save and check

Keep your Python server running, save the files and reload http://localhost:8001/. If you need to restart the server, run python -m http.server 8001 in the scc-language-access folder.

- All languages + All services + All locations: 30 cards, with 12 mapped public contact locations.
- Hindi + All services + All locations: 11 cards, with 5 mapped locations. The request markers mean language assistance still needs confirmation.
- Spanish + work category + Mountain View: one card and one pin for the Day Worker Center.
- Any mapped card: Show on map should open its pin. In the pin, View resource details should open and focus the matching card.
- Get directions should open Google Maps with the published address and let you choose the travel mode.
- All languages + transport category + Mountain View: no results and no old pins left over.

If the map is blank, check that vendor and data are directly inside scc-language-access, not inside an extra nested Resource_Map_Helper folder. Full UI/content translation remains a separate project task.

## How the connection works

The submit handler creates one matches array. ResourceResults.render uses it for cards; ResourceMap.update uses the same array for pins. locations.json links coordinates to services through matching IDs, not names. Map initialization fetches locations separately so a map failure does not prevent the service list from loading.

Read docs/MAP_SOURCES_AI.md before writing your project acknowledgments or AI disclosure.
