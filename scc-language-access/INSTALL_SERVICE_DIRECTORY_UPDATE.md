> For the latest translation update, use INSTALL_TRANSLATION_COMPLETION.md.

# Install the 221-listing update

This is a complete app folder. It includes earlier search, language, map, support-filter and transit changes, so it can replace either the 31-resource or 43-resource version. It does not publish the website or change the private GitHub repository automatically.

## 1. Save and back up

Save open VS Code files with Ctrl+S. Make a backup copy of the existing `scc-language-access` folder somewhere outside `CongressionalAppProject`, such as Downloads. This protects any personal edits made after the last shared version.

## 2. Copy the update

1. Right-click `Service_Directory_221_Update.zip` and choose **Extract All**.
2. Open the extracted `scc-language-access` folder. You should see `index.html`, `app.js`, `data`, and `vendor`.
3. Copy **everything inside that folder**.
4. Paste into your existing app folder:
   `C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject\scc-language-access`
5. Choose **Replace the files in the destination** when Windows asks.

Copy the contents into the existing app folder; avoid creating a second nested `scc-language-access` folder. Keep the outer `CongressionalAppProject` folder and its Git setup. No code needs to be pasted into individual files.

## 3. Open the app

If the server is already running, keep it and refresh the browser with Ctrl+F5. Otherwise open one VS Code terminal and run:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
python -m http.server 8001
```

Open http://localhost:8001/scc-language-access/ . Keep the server terminal open while using the local app. If port 8001 is already in use, first check whether that URL already opens the app.

## 4. Five-minute browser check

Clear the search, select All services, All locations, and the default support type. Leave the new undocumented-language checkbox unchecked.

| Language | Total listings | Mapped entries |
| --- | ---: | ---: |
| All languages | 221 | 194 |
| Spanish | 165 | 142 |
| Hindi | 25 | 14 |
| German | 22 | 13 |

Counts on the page may use localized numerals. Map entries can overlap at a shared address; counting visible pin shapes is not reliable.

- All languages initially shows 50 cards. **Show more resources** loads another page; 221 is the total, not the initial card count.
- With Spanish selected, search `jornalero`. The Day Worker Center should appear. Clear the search afterward.
- In German, select the option to include resources without documented language help: the total becomes 221 and mapped entries become 194, including a separate gray-pin group. This does not confirm German assistance. Uncheck it afterward.
- Check a later-page map popup's **View resource details** action. Its card should appear even if it was not in the first 50.
- Select Persian, then another language. Native tile names should remain recognizable, and the page direction should return correctly.
- Enter a starting point in your chosen language, apply it, and open one transit link. Check the destination before using it.

These browser checks still need to be performed on your computer. Automated checks used a DOM/Leaflet harness; an actual rendered browser and fluent-speaker review were unavailable during packaging.

## 5. Save to GitHub after checking

Use another terminal while the server terminal stays running:

```powershell
cd "C:\Users\Mayan\OneDrive\Desktop\CongressionalAppProject"
git add -- scc-language-access
git commit -m "Expand resource directory to 221 listings"
git push
```

The LF-to-CRLF warnings previously seen on Windows are informational. The folder-specific add command avoids staging ZIP files in the parent folder. Record your actual browser results and any edits in your project log.

## Known limits

This is a checked directory snapshot, not a live booking or availability feed. Food schedules can change, and past distribution dates are hidden automatically. Call or use the linked official listing before traveling. Translations are drafts. Missing keys on older cards were completed in the October 24 translation update; wording still needs fluent-speaker review. This update reaches hundreds of listings, but does not claim every service in the county.
