> For the latest complete app update, use INSTALL_BILINGUAL_NAMES.md.

# Install the translation completion update

This complete app folder preserves the 221 resource listings and 194 map entries. It fills missing translations on older cards, their expanded instructions and map notes, fixes language names that could appear as codes, and indexes the new translations for search. No new API, package installation or key is needed.

## Replace the app files

1. Save your open VS Code files. Keep a backup copy of your current `scc-language-access` folder outside `CongressionalAppProject`.
2. Extract `Translation_Completion_Update.zip`.
3. Open the extracted `scc-language-access` folder and copy **everything inside it**.
4. Paste into `C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access` and choose **Replace files**.
5. Refresh http://localhost:8001/scc-language-access/ with **Ctrl+F5**.

Copy the contents into the existing app folder; do not create another nested app folder. Keep the outer Git repository.

If the server is not running, use one VS Code terminal:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
python -m http.server 8001
```

## Check the update in your browser

- Select Hindi and enable the option to include resources without documented help in that language. Search `दिहाड़ी`. Open the Day Worker Center card and its details. The description, eligibility, hours, instructions and map note should have Hindi text. The checkbox does not establish Hindi-speaking staff at that resource.
- Try another language, such as French, and inspect an older library or housing card with the broader-directory option enabled. Open its details and map popup too.
- Check the language names within cards. Arabic, Turkish, Tongan, Portuguese, Burmese, Dari and Pashto should appear as language names rather than short codes.
- Switch to Persian and back. The page direction and fixed native tile names should remain correct.
- Reset search and filters and uncheck the broader-directory option. The counts remain All languages **221 / 194**, Spanish **165 / 142**, Hindi **25 / 14** (resources / mapped entries).

Official organization names, street addresses, program identifiers such as CalFresh, and quoted labels from external sites remain recognizable. English labels quoted in instructions have a translated explanation. Their presence is different from a missing translation of a paragraph. The map's geographical labels and external Google Maps pages are controlled by their providers.

The automated checks assess coverage, formatting, application behavior and known search aliases. Wording still needs fluent-speaker review; a rendered browser was unavailable during preparation.

## Save after your browser checks

In a second terminal while the server remains running:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
git add -- scc-language-access
git commit -m "Complete resource card translations across supported languages"
git push
```

For future resource edits, the included check runs with Python alone:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access"
python tools/check_translations.py
```
