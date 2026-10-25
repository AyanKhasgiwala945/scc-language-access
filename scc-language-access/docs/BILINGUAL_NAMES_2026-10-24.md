# Bilingual organization and site names — October 24, 2026

## Behavior

The existing directory contains 208 distinct displayed organization/site names across 221 listings. Locale packs now contain 2,704 explicit display-label entries. These labels cover all 13 non-English interfaces; English continues to use the published title.

Hindi, both Chinese scripts, Japanese, Korean, Persian and Russian have local-script labels except familiar retained acronyms. Latin-script interfaces keep identifying brand names and localize selected generic institutional descriptors. The exact published name appears below the local title when it is not already present, so users can recognize signs or name a provider when contacting it. Cards, map popups and accessible marker labels share the same heading logic.

These are AI-assisted draft readings and descriptive display labels, not assertions of official translated organization names. Fluent-speaker and provider-name review remain pending. No provider was contacted for this update. All published source names remain available.

The new labels are stored separately from paragraph translations under organization_names in each locale JSON file. The name helper uses the current interface locale, including the difference between Chinese scripts, without changing spoken-language matching. If a language pack fails, both its body translations and name labels reset together to the existing English fallback.

Search retains all prior aliases and adds every display label and resulting localized title. Both the new label and published name remain searchable in any interface, subject to the user's service-language and other filters. The filter that includes undocumented-language support remains explicit.

## Scope and data preservation

No resources were added in this release. The directory remains **221 listings, 194 mapped entries and 105 source records**. The source data, eligibility, language evidence and public map destinations are unchanged. Original street addresses continue to populate directions links. The directory remains an incomplete, food-weighted snapshot.

Bulk expansion was recommended to pause while bilingual names, mobile checks, publishing and the demonstration are finished. This is not a permanent limit; later additions can address specific unmet needs or underserved categories. A larger record count is not a substitute for usable access.

## Checks

The new name suite exercises all 221 listings in each non-English interface, published-name retention, card and popup agreement, native tiles, RTL behavior, extra name-search aliases, unchanged destinations, failed-pack fallback and safe text rendering. It performs 5,746 local-label/published-name search checks. The existing nine-group directory suite and 23-group multilingual search compatibility suite also pass. The compatibility suite uses historical fixture counts, not the current directory totals.

The Python checker validates 737 resource/interface keys and all 208 name labels in each of the 13 packs. Packaging verifies JavaScript syntax, JSON, local HTTP assets and archive bytes. See BILINGUAL_NAMES_TEST_RESULTS.json for the actual automated results.

These are DOM/Leaflet integration and static checks. No rendered-browser, mobile-layout or fluent-speaker review is claimed. The installation guide contains concrete checks for the student's computer.
