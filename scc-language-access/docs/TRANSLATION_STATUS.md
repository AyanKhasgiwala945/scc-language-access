# Translation status — October 24, 2026

The update fills **1,864 missing dictionary entries** across all 13 non-English packs. All currently required keys for resource titles, descriptions, eligibility, hours, access instructions, support caveats, service areas, source headings, public map notes and application controls have mappings in every pack. Both Chinese scripts are included.

Coverage is checked across every one of the **221 resource listings**, including the optional undocumented-language view. This resolves the older-card missing-key limitation recorded in the October 23 expansion report. Coverage does not certify idiomatic wording or establish provider language availability. All non-English packs remain drafts awaiting fluent-speaker review.

| Interface | Missing entries filled | Default resources / mapped entries |
| --- | ---: | ---: |
| Chinese, Simplified | 106 | 56 / 36 |
| Chinese, Traditional | 106 | 56 / 36 |
| Filipino | 147 | 33 / 21 |
| French | 178 | 23 / 14 |
| German | 179 | 22 / 13 |
| Hindi | 159 | 25 / 14 |
| Italian | 179 | 22 / 13 |
| Japanese | 172 | 26 / 16 |
| Korean | 152 | 28 / 16 |
| Persian | 152 | 29 / 17 |
| Russian | 161 | 25 / 13 |
| Spanish | 61 | 165 / 142 |
| Vietnamese | 112 | 72 / 53 |

Default counts assume empty search, All services, All locations, default support type, the broader-directory option unchecked and any listed Chinese variety. English remains **211 / 187**; All languages remains **221 / 194**. A stricter evidence filter or a specific spoken Chinese variety changes counts. These are evidence counts, not translation-completeness counts.

Native tile names remain fixed, with translated secondary names. Persian retains right-to-left behavior and isolated contact values. The seven extra source-listed languages now have localized names instead of raw language codes.

Organization and site names now have separate local display labels; the published spelling appears underneath when needed for recognition. Familiar acronyms, geographical names, postal addresses and identifiers such as CalFresh may retain their identifying spelling. The new labels are draft readings or descriptive renderings, not verified official translations. Instructions that refer to an English button on a provider's site retain the quoted label with a localized explanation. Third-party map labels and external pages follow those services' language behavior.

## Automated checks

The included Python checker validates 737 required keys in each pack and template placeholders. An instrumented DOM/Leaflet harness exercises 2,873 card-language combinations and 2,522 mapped-entry/language combinations, including all later-page cards, and checks for unexpected English fallback. Separate integration checks cover default counts, filters, native names, RTL state, language names, search, directions and failure behavior. The 23-group search compatibility suite uses historical fixture counts and preserves all 196 interface/query-language combinations.

These checks are not a rendered-browser or fluent-speaker review. If a pack cannot load, the intentional native-language notice and English fallback remain available. Check actual line wrapping, mobile layout and wording in the browser.

For future data changes, run `python tools/check_translations.py` from the app folder. Add missing mappings before publishing a new resource, and extend the multilingual search index without deleting curated aliases.

The bilingual name update adds 208 explicit name labels per non-English pack. The coverage checker validates these alongside the 737 resource/interface keys. See BILINGUAL_NAMES_2026-10-24.md and BILINGUAL_NAMES_TEST_RESULTS.json.
