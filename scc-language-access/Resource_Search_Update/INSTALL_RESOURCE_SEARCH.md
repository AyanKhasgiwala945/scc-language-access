# Install the resource-name search update

This update completes `matchesResourceName` and connects a name-search input and Clear name search button to the resource cards and map. Search matches both original English names and their names in the selected interface language. All 14 interface choices are supported. New translations are AI drafts, consistent with the current translation status.

## Install on your Windows computer

1. Save open files in VS Code before installing.
2. Extract Resource_Search_Update.zip. Open the extracted Resource_Search_Update folder.
3. Copy everything inside it into your existing app folder:

   C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access

4. Replace same-named files and merge into the existing data and docs folders. Keep the existing services.json, locations.json, vendor folder, and other app files. If VS Code reports an external change afterward, reload the file from disk rather than restoring an older editor buffer.
5. Keep the current Python server running. Open http://localhost:8001/scc-language-access/ and press Ctrl + F5.

The package includes the existing language-support menu, automatic filtering, Chinese spoken-language selector, native language names, Persian layout, working map initialization, and transit starting-point integration. It does not replace the resource dataset, location dataset, README, or project history.

## Quick checks

- Select Spanish, All services, All locations, and All resources. A blank name search shows 23 resources.
- Search `  DAY WORKER  `. Expect one Day Worker Center resource and one pin.
- Search `zzzxxyy`. Expect no resources and no resource pins, with translated instructions to clear the search or change filters.
- Click Clear name search. Expect the 23 Spanish resources to return. Focus remains in the search field.
- Select German and Language listed. Expect zero resources and pins, just as before.
- The search field retains its text across language changes. A name must match the original English name or its translation in the currently selected language.
- With another language selected, copy part of a displayed translated resource name into the field and check its result. Chinese/Japanese text composition is applied after characters are committed.

Search ignores capitalization, surrounding spaces, repeated whitespace, and canonically equivalent Unicode text. It is a literal name filter, rather than a chatbot or an automatic query translator. Empty searches allow all resources through the name filter; language, service type, location, and evidence filters still apply.
