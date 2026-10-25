> Historical expansion report. The older-card translation gaps described here were completed in the October 24 update; see TRANSLATION_STATUS.md.

# Resource directory expansion — October 23, 2026

## What changed

The collection now contains **221 resource listings**, **194 mapped entries**, and **105 source records**. This is 178 more listings than the 43-resource update, or 190 more than the last confirmed 31-resource installation. Five existing food entries were refreshed instead of duplicated. The directory includes programs and specific service locations; counts are not distinct organizations.

| Category | Listings |
| --- | ---: |
| Work support | 5 |
| Legal and advocacy | 8 |
| Benefits and health access | 10 |
| Food and basic needs | 152 |
| Housing support | 9 |
| Domestic violence and survivor support | 4 |
| Learning and library resources | 7 |
| Community and language assistance | 24 |
| Transportation | 2 |

Coverage remains concentrated on Santa Clara County with selected nearby programs retained from earlier versions. The list is substantial but incomplete. It is weighted toward food assistance and does not claim hundreds of distinct services in every category.

## Public sources and selection

- [Second Harvest of Silicon Valley food finder](https://www.shfb.org/get-food/): 147 food-distribution listings at 146 distinct upstream sites, representing 149 upstream program IDs after consolidation. Required Santa Clara County, active/current programs and intake open to new clients. Excluded 40 programs marked closed to new clients. Duplicate campaigns at the same site/type were merged. Distribution dates are not extra services.
- [FIRST 5 Santa Clara County family resource centers](https://first5kids.org/find-a-family-resource-center/): all 18 centers in that published directory, with source-listed contact addresses, phones and languages. These are locations within a network, not 18 independent organizations.
- Provider and government pages for housing/rent help, disability services, immigration consultation, court help, three SCVH clinics, adult schools, energy assistance, home repairs, NOVAworks, WIC, IHSS and housing interest lists. Each record links its actual source IDs in services.json; all 105 source references resolve.

The public food finder supplies distribution facts; no One Degree access, account, private data, API key or copied Google Maps configuration is required or included. Descriptions are concise summaries. Official listings remain the authority for changes. No blanket reuse license for the providers' sites is asserted.

## Deduplication and geographic quality

The five refreshed existing IDs are sunnyvale-food-assistance, wvcs-food-market, csa-food-nutrition, sacred-heart-food-clothing and sccs-food-distribution. Historical fields are retained for provenance and are not rendered as current instructions.

Locations contain 184 approximate U.S. Census Bureau address matches and 10 attributed coordinates from the public food finder. There are 181 distinct normalized published address strings; this does not establish a distinct-building count. No entrances, suites or pickup points were field verified. Several resources legitimately share an address. Phone-only or unconfirmed destinations remain usable without pins.

The food finder's Prospect High School address/city was corrected against the [official school's published footer](https://prospect.cuhsd.org/) to **18900 Prospect Road, Saratoga, CA 95070**. CSA food pickup and West Valley Community Services' food market now have sourced map entries. Directions retain published addresses instead of routing only to geocoded points.

Food Connection phone links on imported food listings reach **Second Harvest referral assistance**, not each distribution site's direct line. The distinction appears next to the call action. School enrollment/full notices and the Catholic Charities consultation charge remain visible in the relevant records.

## App behavior for the larger collection

The default language filter continues to separate listed support, help to request and written resources. Named interpreter languages now have their own evidence mode. Generic Chinese is not treated as Mandarin or Cantonese, and machine translation does not imply fluent staff.

The optional undocumented-language checkbox adds clearly separated results and gray pins without promising language support. A stricter support filter still excludes evidence that does not meet it. Pagination initially renders at most 50 cards per group; all matching map entries remain available, and a popup can reveal a later-page card with directions.

Food dates are snapshot data, displayed in California local time. Completed dates are hidden; the official-listing fallback appears when no future dates remain. This is not live inventory, enrollment or appointment availability.

All new/refreshed display fields have draft mappings in 13 non-English packs. Earlier records can still have English fallback. Native names on language tiles and curated native search aliases are retained. See TRANSLATION_STATUS.md for the remaining language-review work.

## Validation actually performed

Nine automated integration groups check the 221-record dataset, 194 map entries, evidence modes, all 14 interfaces, paging, later-page map links, multilingual search, food phone attribution, school notices, expired events, native directions and failure fallbacks. A separate 23-group compatibility suite checks prior multilingual/search behavior against the original 30-record fixture; those fixture counts are historical test expectations, not current totals. A native-city alias regression found during index rebuilding was corrected and the full suite passed afterward.

Additional packaging checks validate JavaScript syntax, JSON, local HTTP asset paths and ZIP contents. See DIRECTORY_TEST_RESULTS.json and DIRECTORY_SEARCH_REGRESSION.json for the automated results.

These were DOM/Leaflet harness checks, not a rendered-browser session. Chromium installation was unavailable. No fluent-speaker review, provider contact, physical visit or student browser testing is claimed. The installation guide contains concrete browser checks for the student to perform.

## Maintenance and remaining work

Refresh dated food schedules, enrollment notices and intake status from the official sources. Continue expanding underrepresented categories, check older translations across all interface choices, and test the rendered desktop/mobile app. The count has reached hundreds; it is not thousands or all county services. Growing further requires additional deduplicated source coverage rather than counting dates or translations as services.
