> Historical 43-resource installation notes. For the current 221-listing update, use INSTALL_SERVICE_DIRECTORY_UPDATE.md.

# Install the 43-resource expansion

This update builds on the working multilingual/transit version pushed as commit `41169f7`. It contains 22 files and adds 12 programs, taking the collection from 31 to 43 entries across 32 providers.

1. Save open files in VS Code.
2. Extract `Service_Expansion_43_Update.zip`.
3. Open the extracted folders until you directly see `index.html`, `app.js`, `i18n.js`, `resource-search.js`, `resource-map.js`, `data`, and `docs`.
4. Copy **all those contents** into:
   `C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access`
5. Replace matching files and merge the existing `data` and `docs` folders. Do not create a second app folder inside the app.
6. Start the server if needed, then press **Ctrl+F5** in the browser.

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
python -m http.server 8001
```

Open `http://localhost:8001/scc-language-access/` and leave the server terminal running.

## Quick browser checks

Keep service type, service location and support type unrestricted and clear the search before checking totals.

| Selection | Expected resources | Expected map entries |
| --- | ---: | ---: |
| All languages | 43 | 18 |
| Spanish | 36 | 16 |
| Hindi | 19 | 8 |
| Vietnamese | 27 | 11 |

In Spanish, search `Medicare`: one Sourcewise HICAP resource with phone `408-350-3200` and instructions to choose option 2. Search `comidas a domicilio`: one Sourcewise home-delivered meals resource. Search `jornalero`: the existing Day Worker Center and its map entry. Clear the search to return to 36 Spanish resources.

There are 18 mapped resource entries at 17 distinct addresses: the two Law Foundation programs share an office. Phone referrals, online classes, home delivery and an unconfirmed food pickup location do not get a destination pin.

## Save after checking

Open a **second terminal**, leaving the server running:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
git add -u -- scc-language-access
git add -- scc-language-access/INSTALL_SERVICE_EXPANSION.md scc-language-access/docs/SERVICE_EXPANSION_2026-10-21.md
git commit -m "Expand multilingual resource collection to 43 programs"
git push
```

Copy both new Markdown documents during installation so the second `git add` command can find them. Provider websites and phone intake remain external services. The source-review notes describe language evidence, eligibility caveats and remaining checks.
