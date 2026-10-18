# Map sources, dependencies and assistance

Prepared October 18, 2026. This file describes this map addition only.

## What the map represents

- 12 selected public contact addresses from the existing 30-resource collection.
- Address evidence and the Census match response metadata are preserved per location in data/locations.json.
- Public contact offices are not necessarily walk-in service sites or the venues for every activity. The popup notes explain appointment, intake and program-location limitations.
- Confidential shelter locations and administrative-only addresses are not used as public destination pins.
- West Valley Community Services Food Market has a published address but did not receive an exact match in this Census batch. Its resource card remains available without a pin while the coordinates are reviewed.
- Other phone, online, multiple-site and unresolved programs remain in the list. Absence of a pin does not mean absence of service.
- Geographic pins do not determine eligibility or confirm selected-language availability. Language classifications come from the existing resource-results.js helper and its source-supported language records.

## Dependencies and sources

1. Leaflet 1.9.4, a third-party open-source mapping library.
   - Guide: https://leafletjs.com/examples/quick-start/
   - Reference: https://leafletjs.com/reference.html
   - Distributed JavaScript and CSS were checked against the integrity hashes in the official quick-start guide.
   - The unmodified distribution, license and a retrieval/hash manifest are included in vendor/leaflet. Retain the license with distributed copies.
2. OpenStreetMap standard raster tiles and contributors' geographic data.
   - Tiles: https://tile.openstreetmap.org/{z}/{x}/{y}.png
   - Copyright and attribution: https://www.openstreetmap.org/copyright
   - Tile policy: https://operations.osmfoundation.org/policies/tiles/
   - The map keeps visible attribution and uses ordinary browser requests and caching. There is no tile prefetching, bulk download, offline tile cache, location tracking or live geocoding.
   - Internet access is required for the map background. If tiles fail, the list and address directions links remain available. Tile service availability is best effort; review the provider policy before wider deployment.
3. U.S. Census Bureau Geocoder.
   - API: https://geocoding.geo.census.gov/geocoder/Geocoding_Services_API.html
   - Batch endpoint: https://geocoding.geo.census.gov/geocoder/locations/addressbatch
   - Benchmark: Public_AR_Current (4), queried October 18, 2026.
   - 13 selected public addresses were submitted in one batch; 12 returned exact street-address matches. Suite numbers were omitted from geocoding, and preserved in the published address for directions.
   - The returned coordinates interpolate positions along address ranges. They are approximate street-address locations, not independently verified entrances, building footprints or accessibility routes.
4. Google Maps directions URLs.
   - Documentation: https://developers.google.com/maps/documentation/urls/get-started
   - Directions use api=1 and the encoded published destination address. No API key or forced travel mode is used.

## Assistance record for the student's project log

AI assistance supplied the map helper JavaScript, CSS, integration instructions, address selection/research, batch-geocoding script and logic checks. Leaflet is a third-party library; the student did not write its source code.

The student should record their actual integration, debugging, testing and independently developed features accurately. Do not present provided helper code or AI-produced research as work completed independently by the student. Full translation, additional independently verified locations and the student's own feature development remain separate work.

## Validation limits

The preparation checks exercise filtering, stale-marker removal, map/card links, queued initial updates, duplicate prevention and failure behavior with a Node DOM/Leaflet test harness. They do not constitute a rendered browser or physical-site test. Use the browser checklist in MAP_SETUP.md and confirm locations with providers before treating them as verified entrances.
