> For the latest complete app update, use INSTALL_RESOURCE_ACCORDION.md.

# Install the bilingual name update

This complete app folder includes the prior 221-listing directory and translation completion. You can install it directly without installing the previous ZIP first. No API key or additional software package is required.

Resource cards and map popups now show a local display label and the published organization or site name underneath when they differ. The directory has 208 distinct displayed organization/site names across its 221 listings; this is not a count of 208 independent organizations. Familiar acronyms and names already in the selected script may remain unchanged. Search accepts the added labels as well as the published names.

## Copy the update

1. Save open files in VS Code and keep a backup of your current `scc-language-access` folder outside `CongressionalAppProject`.
2. Extract `Bilingual_Names_Update.zip`.
3. Open its `scc-language-access` folder. Copy **everything inside it**.
4. Paste into `C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access` and choose **Replace files**.
5. Refresh http://localhost:8001/scc-language-access/ with **Ctrl+F5**.

Keep the outer Git repository. Avoid nesting another `scc-language-access` folder inside the existing one.

If the server is not running, use one VS Code terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
python -m http.server 8001
```

## Browser checks

- Select Hindi and enable the option to include resources without documented help in that language. Search `संडे फ़्रेंड्स`. The result should show a Hindi display label with **Sunday Friends Foundation** underneath. Open its map popup and check both names there too.
- Search `Sunday Friends` in the same interface. It should still find the resource. Clear the search afterward.
- Select Persian. The local text should follow right-to-left layout, while the published name and street address remain readable in their original order.
- Try French or Spanish on a library or school listing. Generic institutional wording can be localized while the published name remains available underneath.
- Reset all filters and the search and turn the broader-directory option off. Counts remain All languages **221 resources / 194 mapped entries**, Spanish **165 / 142**, Hindi **25 / 14**.
- Open a directions link and confirm the original published destination. Street addresses were not translated or replaced.

The broader-directory checkbox does not confirm that staff speak the selected language. Name labels also do not change language-support evidence.

The new local labels are draft readings or descriptive renderings. They have not been verified as providers' official translated names or reviewed by fluent speakers. Published names are retained for identification. Automated checks passed, but the student still needs to check actual browser layout and wording.

## Save after checking

Keep the server terminal running and use a second terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
git add -- scc-language-access
git commit -m "Add bilingual organization names and searchable local labels"
git push
```

The included coverage check runs from the app folder with `python tools/check_translations.py`.
