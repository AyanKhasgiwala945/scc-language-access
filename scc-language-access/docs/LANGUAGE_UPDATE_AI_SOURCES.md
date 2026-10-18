# Language update: sources, assistance and limits

Prepared October 18, 2026.

AI assistance supplied this localization architecture, the replacement integration files, draft translations for all 13 non-English interfaces, the transit-link addition, setup instructions and preparation checks. The native-language recovery behavior and transit goal were specified by the student. Record the student's actual integration, debugging, testing and independent implementation separately; do not claim AI-produced helper code or translations were created independently by the student.

The local JSON dictionaries translate the existing source-reviewed service data. No runtime AI translation service or paid translation API is used. The starting-point form accepts user input in browser page memory; it is not saved by the app and is included in directions links that users open.

## Language-name consistency

The picker now uses the browser's standardized Intl.DisplayNames data for all 14 interface languages and all 14 target labels. Native names remain fixed. Language-name data is independent of whether a full body-text translation pack has been completed.

- Unicode CLDR overview: https://cldr.unicode.org/
- Hindi language-name data: https://www.unicode.org/cldr/charts/48/summary/hi.html
- JavaScript internationalization specification: https://tc39.es/ecma402/#sec-intl-displaynames-constructor

The local preparation runtime reports CLDR 48.0 and ICU 78.3; the user's browser may have a different data version. Its Hindi display name for French is फ़्रेंच. The earlier फ़्रांसीसी is a valid Hindi word, but the standardized label is used consistently for this picker. This does not independently validate the AI-translated resource prose.

Chinese Simplified and Traditional writing are separate interface choices; spoken Mandarin/Cantonese are separate service filters. Source evidence for an unspecified Chinese language must never be reclassified as confirmed Mandarin or Cantonese.

All 13 non-English packs cover every resource currently returned for each selected service language, all source titles used by those records and their mapped contact notes. Official publisher/provider names and published addresses remain identifiable. A native-language notice is shown only if a translation pack fails to load. No professional, native-speaker or provider validation is claimed.

## Spanish and Vietnamese batch

Spanish includes 341 translated text entries for 23 resource cards and 10 mapped public contact locations. Vietnamese includes 282 entries for 17 cards and 7 mapped locations. These are the current dataset's matches, not a count of independently confirmed language-speaking providers. The distinction between listed language support, assistance to confirm and written information is preserved.

The county's official Spanish benefits page and Vietnamese service-navigation page were reviewed as terminology references and to compare the corresponding access facts. They do not constitute a review of this app's translations:

- https://ssa.santaclaracounty.gov/solicite-beneficios-publicos
- https://vasc.santaclaracounty.gov/services/benefits-assistance-service-navigation-and-translation/ho-tro-ve-phuc-loi-xa-hoi-dieu

No records, eligibility decisions, service-language evidence or coordinates were changed by this translation batch. Hours and contact instructions are translations of the existing collection. No disputed service-navigation opening time was inferred from the county page's ambiguous time text.

## Transit documentation reviewed

- Google Maps URLs: https://developers.google.com/maps/documentation/urls/get-started
  - Directions use api=1 with an encoded destination.
  - travelmode=transit selects public-transit directions, without a Maps API key.
  - The documented Maps URLs parameter list does not offer a UI-language setting. An external Maps route can follow the user's Maps/app settings instead of this page's language.
- Google Maps Embed API: https://developers.google.com/maps/documentation/embed/embedding-map
  - Directions mode documents an origin, destination, mode=transit and a language parameter for interface/map labels, subject to tile support.
  - This requires provider setup and an API key, and has not been integrated. Check current provider requirements and actual language behavior before choosing it for the full planner.

Leaflet, OpenStreetMap and Census sources remain documented in the earlier MAP_SOURCES_AI.md file. Keep those source and license files in the project.

## Verification

Check filtering counts against the English implementation, dictionary coverage of the returned records, stable native labels, preservation of selected filter values, rapid-switch behavior and map/card actions. Preparation checks do not replace fluent-speaker review, provider confirmation, a user's actual journey or the student's local browser check after copying the files.

## Remaining-language batch

Added Simplified Chinese, Traditional Chinese, Filipino, German, Italian, Japanese, Korean, Persian and Russian together. The new packs retain existing evidence classifications, eligibility conditions, fees, appointment rules, safe callback instructions and administrative-versus-public address distinctions. No provider records, coordinates or language-support claims were expanded by translating them.

Traditional Chinese was prepared from the Simplified Chinese draft using the installed ICU 74 Simplified-Traditional transform, followed by terminology adjustments (for example 資訊, 載入 and 連結). This converts writing forms; it is not independent translation or fluent review. Both scripts need review in context. ICU's transform documentation: https://unicode-org.github.io/icu/userguide/transforms/general/ . ICU is a preparation tool, not a browser dependency shipped in the ZIP.

Persian support adds RTL page and popup flow, a stable language-grid order, LTR map geometry, isolated published addresses and isolated phone-number substitutions. The companion language-layout.css changes language flow without decorating the app. A general data-loading error now also translates, and a failed map's status updates when languages change.

The preparation tests pass for all 14 body languages and all 196 ordered switches. Each pack has coverage for every current matching-resource field, category, static label, source title and relevant map note. Tests also cover all 13 missing-pack fallbacks, translated data/map failures, preserved filters, support categories, card/pin counts, phone/address isolation and existing transit URLs. The test environment is a Node DOM/Leaflet harness using the parsed HTML, not a rendered browser. This does not certify fluency or actual transit access.

## Starting-point increment

AI assistance supplied resource-journey.js, its integration in the HTML/app/map files, ten new control/status translations for each non-English pack, this guide and automated checks. Record the student's own understanding, implementation and testing separately. The project still requires meaningful student technical contribution and accurate AI disclosure.

The form accepts an address, neighborhood or station, applies it only after Update directions, and clears it explicitly. It adds the documented origin parameter to both existing directions modes. The destination remains each mapped resource's published address, including the suite; public-transit links retain travelmode=transit. No location permission, geocoder, account, new backend, storage or routing API was added. Updating the origin refreshes links without moving the map. Source facts, language-support evidence, coordinates and pin eligibility remain unchanged.

Google Maps URLs documentation was checked again for origin, destination, travelmode and encoding: https://developers.google.com/maps/documentation/urls/get-started . The URLs are limited to 2,048 characters; the form limits input to 160 characters and uses URLSearchParams for encoding. Starting-point text is placed in a bdi element with textContent and automatic direction, including on the Persian page. No claim is made that a typed free-text place has been geocoded or independently verified.

The Node integration harness checks start/destination preservation on cards and closed popups, transit mode, Unicode and punctuation encoding, all 14 interface languages, retained draft versus applied input, filters, clearing, long-input rejection, missing-map-helper fallback, unchanged map/pin objects and no data fetch containing the starting-point text. The earlier 196-switch and dictionary-coverage checks still pass. These are not a rendered-browser or live-journey test. Google Maps controls route language and availability; the in-app multilingual planner remains pending.
