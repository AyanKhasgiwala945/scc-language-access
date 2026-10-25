# Install the calm-teal design

This complete app package includes the latest heading-translation fix, all 221 resources, all 194 mapped entries, and the collapsible cards.

1. Save open files in VS Code and keep a backup of the existing app folder outside the project.
2. Extract `Calm_Teal_UI_Update.zip`.
3. Open the extracted `scc-language-access` folder and copy **everything inside it**.
4. Paste into `C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access` and choose **Replace files**.
5. Open http://localhost:8001/scc-language-access/ and press **Ctrl+F5**.

The new `ui-theme.css`, `app-config.js`, and `resource-directions.js` should be directly beside `index.html`. Do not put another `scc-language-access` folder inside your current one. Assets use cache version `20261024-5`.

If the server is stopped, run this in one VS Code terminal and keep it running:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
python -m http.server 8001
```

## What to look for

- A calm teal header, soft background, clearer text and white panels.
- Five language columns on a wide screen, three on intermediate widths and two on a phone. Native names remain visible after language changes.
- A prominent resource search, filters grouped in a row on wide screens, and clear primary/secondary buttons.
- On desktop, the resource list and map appear side by side. On narrow screens the map precedes the list, so it is not buried under many cards. The header Resources link and Find resources button take you to the list.
- Each resource remains collapsed until opened. The localized title and complete English reference title stay visible.
- Starting point controls are in the separate expandable **Plan your journey** section. The resource-search field stays distinct.

Try English, Hindi, Korean and Persian; a narrow 390px screen; native-name searches; opening/closing cards; Show on map; and the starting-point form. In Persian, published English names and street addresses retain left-to-right order. This new visual layout still needs your browser review; automated DOM/CSS checks are not a screenshot or physical-keyboard test.

## In-page directions

The optional directions window is implemented. It needs your own Google Maps Embed API key to activate. The shipped `app-config.js` has an empty key, so the existing Google Maps links continue to open normally and there is no broken or unconfigured map window for visitors.

See **EMBEDDED_DIRECTIONS_SETUP.md** to activate it. Google currently lists the Embed API as free with unlimited use, but requires a Google Cloud project, billing account, enabled Maps Embed API and valid API key. No billing account was created and no live Google API key was used to test this package.

## Save after reviewing

Leave the server terminal running and use a second terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
git add -- scc-language-access
git commit -m "Add calm teal interface and optional embedded directions"
git push
```
