# Multilingual resource search — October 19, 2026, version 2

Expanded the earlier name-only search after user feedback. The resource index combines original and translated names, summaries, categories, contact-location text, common native-language service terms, and selected native place-name variants. The 30 provider/resource records and public location data are unchanged. Search aliases describe topics; they do not establish language availability or eligibility. Existing evidence classification and filters remain authoritative.

Added all-language fallback text for the new search controls and empty states, plus versioned asset and locale loading. This addresses newly added English controls when an older locale file is still loading. The observed cause on the user's Windows computer has not been independently inspected.

The input accepts common request wording, case variations, Latin accents or unaccented variants, and canonical Unicode forms. Hindi vowel marks remain significant. Persian keyboard letter variants are normalized for matching. IME composition, debouncing, clearing, filter intersection, and shared card/map results remain supported.

The Spanish day-labor aliases include jornalero, jornalera, jornaleros, trabajador por día, and trabajador del día. The RAE dictionary defines jornalero/jornalera: https://dle.rae.es/jornalero . Provider reference: https://www.dayworkercentermv.org/ . Synonyms, translations and transliterated place-name aliases in other languages are AI-assisted drafts for user review.

## Verification before packaging

- Integration suite passed, including previous map, source-specific destination, starting-point, failure-state, and 196 interface-transition checks.
- Spanish trabajador del dia, trabajador por día, jornalero, and common request wording returned the Day Worker Center.
- 65 day-labor aliases, 126 localized category cases, and food/rent phrase cases were checked.
- All 196 UI-language/query-language combinations retained the documented service-language restrictions.
- All 14 search interfaces and empty states stayed translated with newly added keys removed from the JSON packs to simulate older files.
- Native starting-point text in all 14 languages was preserved in directions URLs. This checks forwarding, rather than Google's geocoding accuracy.
- Static checks passed for 30 HTTP-served assets, script order, unique IDs, JSON and JavaScript syntax, and preservation of resource data and route logic.

These checks use a DOM/Leaflet harness and local HTTP serving. A rendered browser check, real-device keyboard check and fluent-speaker review remain separate.
