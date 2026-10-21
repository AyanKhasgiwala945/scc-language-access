# Transit coverage review — October 20, 2026

## Scope and result

The starting collection had 30 resource entries, including one transport entry: VTA ACCESS paratransit eligibility assistance. This update adds a separate general bus/light-rail customer-service resource. The updated collection has 31 entries, 50 public-source references, and the same 12 approximate mapped public contact locations. Its 25 distinct providers and nine service categories are unchanged.

The transport category is now labeled **Transportation** because it covers regular transit information as well as ACCESS eligibility. Its label and all explanatory text on the new card are included in every interface pack: English plus 13 translated packs. Search aliases include bus and light-rail terms in all 14 interface languages, while existing language-support evidence filters continue to apply.

## Evidence reviewed

Reviewed public sources on October 20, 2026; no provider was contacted.

- VTA, [Help and Contacts](https://www.vta.org/about/contact): current customer-service phone number and phone hours; distinguishes phone hours from downtown counter hours.
- VTA, [How do I start riding VTA?](https://www.vta.org/faq/how-do-i-start-riding-vta): directs riders to customer service for trip planning and questions.
- VTA, [2022 Public Participation Plan, Executive Summary](https://www.vta.org/sites/default/files/2023-05/Executive-Summary-PPP_ADA.pdf), printed page 5 / PDF page 5: describes language-line assistance through customer service. This is a policy document, not a fresh confirmation of an individual language's availability.

The new resource uses **interpreter_on_request_unenumerated** with no named-language promise. Its phone service has no single destination, so it receives no map pin or directions link. Published downtown and headquarters addresses are not used as substitutes for a boarding point. No fares, routes or live arrivals have been hard-coded.

## Verification

- All first 30 resource records, original 47 source records, published destination addresses and map-location bytes remain unchanged.
- Node DOM/Leaflet integration checks: 31 resources / 12 pins in the all-languages view; Spanish 24 / 10; new entry available in the request-based group in all 14 interfaces; source titles, hours, instructions and call link translated.
- 392 combinations of interface language and native bus/light-rail query aliases returned the new regular-transit help entry.
- Spanish `autobús`: one phone resource / zero pins. `jornalero`: existing Day Worker Center / one pin. No-match and clear-search cases retain expected behavior. Category, city and support filters intersect correctly.
- Existing Google Maps transit links preserve the native-script starting point and published destination.
- These are automated DOM/module checks, not a rendered-browser or fluent-speaker review. Student installation/browser confirmation is pending when this document is generated.

## Contributions and remaining work

The assistant researched public sources and drafted the service record, translations, aliases, integration changes and automated checks. The student directed the product requirements and installs/reviews the update. Translations remain AI-assisted drafts pending fluent-speaker review. This update does not establish provider confirmation, complete countywide resource coverage, full in-app routing or a public deployment.
