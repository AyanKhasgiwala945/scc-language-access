# Install the transit coverage update

This update builds on the multilingual resource-search version pushed as commit `19cac95`.

1. Save your open files in VS Code.
2. Extract `Transit_Coverage_Update.zip`.
3. Open extracted folders until you directly see `index.html`, `i18n.js`, `resource-search.js`, `data`, and `docs`.
4. Copy those contents into `C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access`. Replace matching files and merge the folders.
5. Refresh `http://localhost:8001/scc-language-access/` with Ctrl+F5.

Quick check: select Spanish, keep all service types/locations/support types selected, and search `autobús`. Expect one VTA bus/light-rail customer-service resource and no map pin for that phone resource. Its call link should be `408-321-2300`. Clear the search to see 24 Spanish resources. All languages with no filters should show 31 resources and 12 map pins.

The Transportation category includes VTA ACCESS eligibility and the new regular-transit help entry. The new entry appears under request-based language help, not confirmed support for a named language. Existing transit directions for mapped resources still open in Google Maps.

After checking the app, save the update in a second VS Code terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
git add -u -- scc-language-access
git add -- scc-language-access/INSTALL_TRANSIT_COVERAGE.md scc-language-access/docs/TRANSIT_COVERAGE_2026-10-20.md
git commit -m "Add multilingual VTA trip-planning assistance resource"
git push
```

These new documents must be copied along with `docs` for the second `git add` command to find them. The update contains 19 files. It does not contain a new Leaflet library or a replacement map dataset.
