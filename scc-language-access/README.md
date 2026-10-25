> Latest complete package: see [INSTALL_CALM_TEAL_UI.md](INSTALL_CALM_TEAL_UI.md). Optional in-page Google directions setup: [EMBEDDED_DIRECTIONS_SETUP.md](EMBEDDED_DIRECTIONS_SETUP.md).

> Latest complete update: see [INSTALL_HEADING_TRANSLATION_FIX.md](INSTALL_HEADING_TRANSLATION_FIX.md) for the 221-resource app with corrected complete headings and collapsible cards.

# Santa Clara County language-access app

A static web app for finding community resources, understanding documented language support, and opening public-transit directions. The product name remains undecided.

The October 23 directory update contains **221 resource listings and 194 mapped entries**, across nine categories. These are programs and service locations, not 221 independent organizations. Coverage focuses on Santa Clara County and retains selected nearby programs from earlier versions. It is not an exhaustive directory.

The latest update makes every resource a collapsible card with a bilingual heading and side arrow. Start with **INSTALL_RESOURCE_ACCORDION.md** when installing this ZIP. It includes all previous directory, translation and name updates.

## Run locally on Windows

In the VS Code terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
python -m http.server 8001
```

Open http://localhost:8001/scc-language-access/ and leave that terminal running. If it is already running, refresh with Ctrl+F5. The data files require an HTTP server; opening index.html directly as a file is insufficient.

## Current behavior

- Fourteen interfaces: English, both Chinese scripts, Filipino, French, German, Hindi, Italian, Japanese, Korean, Persian, Russian, Spanish and Vietnamese.
- Fixed native language names on tiles, translated secondary names, and Persian right-to-left support.
- Multilingual resource search, category/location filters and separate language-evidence groups.
- Optional inclusion of resources without documented support in the selected language; these have a separate group and gray map pins.
- Fifty initially collapsed resource cards per group, with a button for more. Click a card title or its arrow to reveal its information. All matching mapped entries remain available; a map popup can reveal a card on a later page.
- Public contact locations, source links, access instructions, dated food distributions and transit directions using a starting point typed in the user's language.

Directions open in Google Maps. The app does not calculate routes, guarantee third-party translations, or replace Google Maps language settings. No backend or API key is required for this update. Online maps and directions require internet access.

## Read next

- INSTALL_RESOURCE_ACCORDION.md: current installation and browser checks.
- INSTALL_BILINGUAL_NAMES.md: earlier bilingual-name instructions.
- INSTALL_TRANSLATION_COMPLETION.md: earlier translation-completion instructions.
- INSTALL_SERVICE_DIRECTORY_UPDATE.md: earlier directory-expansion instructions.
- data/README.md: data structure, evidence modes and updating records.
- docs/SERVICE_DIRECTORY_2026-10-23.md: sources, counting method, limitations and validation.
- docs/TRANSLATION_STATUS.md: current translation coverage and review needs.
- docs/DIRECTORY_TEST_RESULTS.json: automated integration checks.

FIRST_SESSION.md, PROJECT_PLAN.md and dated work logs preserve earlier project stages. This README and the October 23 directory report describe the current build. No provider contact or student browser testing is claimed for this update.
