> Historical dropdown-only update. The latest complete package and heading translations are described in INSTALL_HEADING_TRANSLATION_FIX.md.

# Install the collapsible resource cards

This complete app update includes the 221-listing directory, translation completion and bilingual names. Earlier ZIPs do not need to be installed separately.

Every resource starts closed. Only the title in the selected language, its published English name underneath, and a side arrow are visible. Click the title area or arrow to reveal all remaining information. Click again to close it. Cards open independently, so you can compare several resources.

## Install

1. Save open files in VS Code. Keep a backup copy of your current `scc-language-access` folder outside `CongressionalAppProject`.
2. Extract `Resource_Accordion_Update.zip`.
3. Open its `scc-language-access` folder and copy **everything inside it**.
4. Paste into `C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access` and choose **Replace files**.
5. Open http://localhost:8001/scc-language-access/ and refresh with **Ctrl+F5**.

Do not nest another app folder inside the existing one. Keep the outer Git repository. The new `resource-accordion.css` must be alongside `index.html`, and the updated JavaScript files must also be copied.

If your local server is not running, use one VS Code terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
python -m http.server 8001
```

## Browser check

- Initially, each resource should show only its two title rows and arrow. Descriptions, eligibility, language evidence, notices, phone links and directions should be hidden.
- Click an arrow. All of that resource's information should appear, with the arrow pointing up. There is no second dropdown to reach the access instructions or sources.
- Click again to close it. Opening a different card should not close another card you have left open.
- Use Tab to focus a title control, then Enter or Space to open and close it. Check that focus remains visible.
- From a map popup, use **View resource details**. The matching resource should be loaded if needed, expanded, scrolled into view and focused at its title.
- Check Hindi and Persian at a narrow mobile width. The English name and postal address retain their normal order. In Persian the arrow follows the page direction.
- Changing language or filters creates a new result set with cards closed. **Show more resources** adds closed cards while retaining already opened cards on that page.

Resource totals, matching logic, translations and destinations remain unchanged: All languages **221 / 194**, Spanish **165 / 142**, Hindi **25 / 14** (resources / mapped entries, with default filters and the undocumented-language option off).

Automated behavior and data checks passed. The cloud preview browser could not reach the local test server, so actual browser keyboard, visual and mobile checks of this update remain for the student to perform. Translation/name fluency review remains pending from the earlier updates.

## Save after checking

Leave the server terminal running and use a second terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
git add -- scc-language-access
git commit -m "Make resource cards collapsible with bilingual headings"
git push
```
