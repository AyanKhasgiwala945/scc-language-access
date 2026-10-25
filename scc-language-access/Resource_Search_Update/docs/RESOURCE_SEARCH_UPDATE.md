# Resource-name search update — October 19, 2026

AI-assisted implementation requested by the student. Added original/current-language name matching, locale-aware case handling, Unicode normalization without stripping script marks, debounced input, IME composition handling, an explicit clear action, translated search controls, and translated empty-state recovery.

The language-support filter and corrected ResourceResults.setData call are included. Provider records, public addresses, directions logic, and the starting-point module are unchanged. New interface translations remain drafts awaiting fluent-speaker review.

Validation passed before packaging:

- The DOM/Leaflet integration suite passed, including 196 ordered language transitions and original cards, map, starting-point, and failure-handling checks.
- New checks covered original and displayed names in all 14 interface languages, translated controls, blank and nonmatching queries, clearing results, filter intersections, retained transit origin/destination, debounced input, IME composition, Unicode normalization, and latest-request handling.
- The static audit found unique HTML IDs, resolved local asset references, and served 29 assets successfully under the /scc-language-access/ URL prefix.
- Existing translation entries, resource data, and public location data were preserved.

These are programmatic checks against parsed HTML and a DOM/Leaflet harness plus local HTTP checks. A rendered browser check and fluent-speaker review are separate. New native keyboard behavior still needs a real-device check.
