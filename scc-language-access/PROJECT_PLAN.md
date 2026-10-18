# Project plan: October 15–25, 2026

All dates are in America/Los_Angeles. Planned student work: **15 hours total**. These are estimates; translation review depends on reviewer availability.

## Purpose and scope

Help people find public-agency and nonprofit services available in their selected language within Santa Clara County. Service-language matching is the main function. Interface translation makes that search usable.

Initial collection: 10–15 well-documented program records, drawn from Santa Clara County; this is a selected pilot collection, not a comprehensive county directory. Begin with work support, legal/advocacy, and benefits/health access. Add records only when their purpose and language evidence are clear.

Target interface choices: English; Chinese Simplified and Traditional; Filipino; French; German; Hindi; Italian; Japanese; Korean; Persian; Russian; Spanish; Vietnamese. These are 14 choices, including English. The aim is all choices by October 21; human-reviewed and machine-assisted text must remain distinguishable.

## Schedule

| Date | Student time | Concrete outcome |
| --- | ---: | --- |
| Oct 15, Thu | 45 min | Set up the project; review the five starter records; create the first HTML form. |
| Oct 16, Fri | 60 min | Expand toward 10–15 sourced program records; identify gaps for the requested languages. |
| Oct 17, Sat | 120 min | Implement and explain the English result cards and service-language/category/city filters. |
| Oct 18, Sun | 120 min | Add the map, verify coordinates, connect list and markers, and keep non-location services clear. |
| Oct 19, Mon | 90 min | Build the translation-file system; register all 14 interface choices; separate spoken-language matching. |
| Oct 20, Tue | 120 min | Prepare all translated labels and concise cards; record machine-assisted versus reviewed status. |
| Oct 21, Wed | 60 min | Finish the request card, Persian direction support, keyboard access and phone layout; freeze features. |
| Oct 22, Thu | 60 min | Run realistic tasks with 2–3 intended users and available fluent reviewers; record problems. |
| Oct 23, Fri | 60 min | Fix the most important issues, recheck source details, and freeze the service records. |
| Oct 24, Sat | 120 min | Publish the working site; finish README, license, acknowledgments and AI disclosure; record the 1–3 minute demo and draft submission answers. |
| Oct 25, Sun | 45 min | Check public links and submission fields, submit the entry, and retain confirmation. |
| **Total** | **900 min / 15 hours** | **Submit October 25** |

## Technical approach

Use HTML, CSS and JavaScript in VS Code, structured JSON research data, Leaflet for the map and GitHub Pages for the static app. Use verified coordinates for the small collection rather than adding live address-search or routing dependencies. All filtering and interface logic run in the browser. Preserve map attribution and follow the selected map-tile provider's usage policy.

The student implements and understands the main filtering, matching, result rendering, map interaction and localization logic. AI can support bounded tasks such as explanation, debugging, translation drafts and research organization; keep the assistance log accurate.

## Matching rules

1. A selected service language filters the relevant program's documented support, not merely the text displayed on its website.
2. Separate staff/volunteer support, languages listed with the method unspecified, interpreter requests, and translated written resources.
3. A general interpreter offer with no language list can appear as an option to ask about, not as confirmed support for every selected language.
4. A Chinese writing preference must not be used to infer a spoken language. Allow Mandarin and Cantonese choices when appropriate.
5. Show eligibility or membership restrictions and instructions prominently. An administrative office is not automatically a service drop-in location.
6. Missing evidence means unknown. An empty search means no documented match in this pilot, not that a service is unavailable throughout the county.

## Completion criteria

- Language, category and city filters return consistent results from the source-backed collection.
- List and map remain consistent; unverified coordinates do not create invented pins.
- Cards explain the documented help method, source/date, next step and relevant access restrictions.
- Every interface choice has intentional text coverage and a recorded translation-review status; Persian direction and long text are checked.
- Users can display a short language-request card and open the official source/contact details.
- Test a documented match, written-only support, general interpreting, an empty result and a missing field.
- Try the app on a phone and with keyboard-only navigation.
- Record real user feedback, fix important problems and retain a working deployed link.
- Source, license/attributions, README, accurate AI disclosure and demo are ready for submission.

## Deadline and submission

Submit October 25. The official registration page says October 26 at 9 p.m. Eastern, while the 2026 rulebook says noon Eastern. October 25 avoids this conflict. Recheck the actual submission portal before final submission.

The reviewed rulebook requires a functional original student app and a public YouTube/Vimeo demonstration of 1–3 minutes, plus submission answers. It permits AI in a disclosed supporting role and requires substantial student contribution and understanding. The completed local app and actual implementation must be described accurately. If pursuing Hack Club certification, start real Git history early and check its public-source, README and license requirements.

## Time control

Freeze new features after October 21. Protect October 22–25 for testing, corrections, the demo and submission. If work slips, keep the same language architecture and finish a smaller source-backed service collection first. Prioritize review of instructions people will act on. Do not describe machine-drafted translations as fluent-speaker reviewed.
