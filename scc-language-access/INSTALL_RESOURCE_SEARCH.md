# Install multilingual resource search, version 2

1. Save your open files in VS Code.
2. Extract Resource_Search_Update_v2.zip. Open the extracted folders until index.html, app.js, resource-search.js, data, and docs are directly visible.
3. Copy all those contents into your existing app folder:

   C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access

4. Replace same-named files and merge the data and docs folders. Keep the other files already in the app. In VS Code, reload externally changed files if prompted.
5. Keep the Python server running. Open http://localhost:8001/scc-language-access/ and press Ctrl + F5.

## Quick check in Spanish

Select Spanish, All services, All locations, and All resources. The search label should read Buscar recursos and the clear button should read Borrar búsqueda.

- jornalero: one Day Worker Center resource and one pin.
- trabajador del dia: the same resource, even without the accent.
- trabajador por día: the same resource.
- busco un banco de alimentos: food-related resources documented in this collection.
- zzzxxyy: no resources and no resource pins.
- Borrar búsqueda: the 23 Spanish resources return.

## What changed

Search covers original and translated names, descriptions, categories, contact locations, common service terms, and selected native place-name variants across all 14 interface languages. It accepts common request wording and Latin accent variations, while preserving the script marks used in Hindi and other non-Latin scripts. The existing language-evidence filter still controls whether a resource is shown.

A small built-in translation fallback covers the search controls if older JSON packs are being served. Versioned scripts, styles, and translation requests refresh older browser copies. Copy resource-search.js along with the other files: it contains the multilingual search index.

Both free-text fields accept native writing. Starting-point text is passed intact to Google Maps; place recognition and route language there depend on Google Maps. Resource search uses locally maintained translated text and keyword aliases rather than an external translation API. Coverage and wording can be expanded as users test more queries.
