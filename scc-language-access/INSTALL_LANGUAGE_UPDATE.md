# Install the complete language draft update

This package includes English plus draft page translations for all 13 other interface choices, covering all 14 target interfaces. It translates the interface, matching resource details, eligibility, hours, contact instructions, source titles, map notes and error states. All translations still need fluent-speaker review. No runtime translation API or additional account is needed. This version also adds a translated starting-point form for the existing directions links.

## Copy the files

1. Save your open files in VS Code. Keep the Python preview terminal running. If you want a Git checkpoint, use a second terminal in your app folder: run `git add .`, then `git commit -m "Save working app before all-language update"`.
2. Extract the newly downloaded ZIP and open its inner `Language_Update` folder. You should see `index.html`, `i18n.js`, `language-layout.css` and the other companion files.
3. Copy the CONTENTS of that inner folder into your existing `scc-language-access` folder, alongside `styles.css`. Replace matching files and merge the `data` and `docs` folders. Do not copy an extra outer folder into the app.
4. Confirm `i18n.js`, `resource-journey.js` and `language-layout.css` are beside `index.html`. Inside `data/locales` there should now be 13 JSON files: `zh-Hans`, `zh-Hant`, `fil`, `fr`, `de`, `hi`, `it`, `ja`, `ko`, `fa`, `ru`, `es`, `vi`.
5. Refresh your current working app tab with Ctrl+F5 so an older cached script is not reused. The last working URL was http://localhost:8001/scc-language-access/ .

Keep the existing `styles.css`, `resource-map.css`, `vendor/leaflet` folder, `data/services.json` and `data/locations.json`. The update accompanies those files; it does not replace the resource collection or the installed map library. `language-layout.css` handles text flow without redesigning the app.

There are no code fragments to paste into the terminal. The ZIP filename is retained from the earlier Hindi/French update, but this version includes all languages.

## Try the new starting point

1. In Plan your journey, enter `Milpitas BART, Milpitas, CA` and click Update directions.
2. Open Transit options on Google Maps on a mapped card, such as the county Benefits Assistance Center. Check that Google Maps shows your starting point and the resource's published address; the Benefits Assistance Center destination is `1867 Senter Road, San Jose, CA 95112`.
3. Return to the app and change to Hindi, Persian or another language. The form and status must translate while the typed starting point stays readable. The address itself is user input and is not translated.
4. Change a category or location filter and open another mapped resource's transit link. It should retain the same start and use that resource's own destination.
5. Click Clear starting point. Both card links and popup links should stop including the previous start. Google Maps can then choose or confirm a start using its own interface.

Click Update directions after editing the field. Editing alone keeps the previously applied start active. The form supports up to 160 characters. Your entry stays in this page's memory and is not saved by the app; it is included in the directions links you open. Map pins and the current map view do not move when you only update the start.

Routing and live transit instructions remain in Google Maps, with its own language settings. This is an intermediate transit step, not the completed in-app multilingual journey planner.

## Check it in your browser

Set both filters to All services and All locations. For Chinese, set Spoken language to Any listed Chinese variety. Then these counts should appear:

| Selection | Resource cards | Mapped public locations |
| --- | ---: | ---: |
| All languages | 30 | 12 |
| English | 25 | 10 |
| Chinese, Simplified | 18 | 6 |
| Chinese, Traditional | 18 | 6 |
| Filipino | 13 | 6 |
| French | 9 | 5 |
| German | 9 | 5 |
| Hindi | 11 | 5 |
| Italian | 9 | 5 |
| Japanese | 10 | 5 |
| Korean | 12 | 6 |
| Persian | 12 | 5 |
| Russian | 11 | 5 |
| Spanish | 23 | 10 |
| Vietnamese | 17 | 7 |

These are matches in the current source-reviewed collection, not counts of confirmed language-speaking staff. Some cards ask the user to confirm an interpreter; others only offer information or materials. Choosing Mandarin or Cantonese changes the Chinese resource counts separately from the chosen writing system.

- Click several different languages. All explanatory text should change, while every tile keeps its native name. Both Chinese writing systems must work. The French tile stays Français even when the secondary label changes to Hindi, Persian or another language.
- Choose Persian (فارسی). The page and popup text should read right to left; the language tiles should stay in their familiar order. Published addresses and phone digits must remain readable. Open a pin, check its address, then switch back to English or French.
- Keep a category/location selected while switching languages. The filter values must stay selected. A zero-result search must remove old pins.
- Open a resource's contact details, source links and map popup. Confirm translated eligibility, access instructions, hours and map notes.
- Check a narrow window and use Tab and arrow keys/Space with the language picker. Every native name must remain visible.
- Try Show on map, View resource details and both directions links. The transit link opens Google Maps with public transport selected; Google Maps controls its own language. An in-app multilingual trip planner is still pending.

Official organization names, published postal addresses, phone numbers and geographic proper names remain identifiable. App text is translated; external provider websites and map labels are controlled by their providers. New resource records will require matching dictionary updates.

## Preparation checks and limits

Automated Node integration checks exercised the parsed HTML, all 196 ordered language changes, every locale's resource/pin counts, matching-resource dictionary coverage, template placeholders, support categories, filter preservation, map/card actions, delayed requests, failed translation files and data/map errors. Starting-point checks cover card/popup URLs, Unicode punctuation, preserved destinations and transit mode, retained input across languages/filters, clearing, validation and map view preservation. Persian direction metadata, address/phone isolation and return to left-to-right are checked in the DOM; this is not a rendered browser inspection.

Check the copied update in your own browser. Fluent-speaker review and provider confirmation are separate tasks. Read the three files in `docs` for requirements, translation status and the AI-assistance record.
