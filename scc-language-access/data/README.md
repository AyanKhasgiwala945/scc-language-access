# Resource data and language evidence

The current directory has **221 unique resource IDs**, **105 source records**, and **194 mapped resource entries**. The October 23 expansion adds 178 entries to the prior 43-resource collection and refreshes five existing food entries. A program, service location and organization are different units; distribution dates are not counted as separate services.

## Files

- services.json: resource records, categories, public source records, evidence and directory statistics.
- locations.json: approximate public contact coordinates keyed by service_id; there can be several resources at one address.
- languages.json: interface choices, native names and spoken-language mappings.
- locales/*.json: 13 draft translation dictionaries; English is the base text.
- ../resource-search.js: curated concepts and a multilingual index for the current resource IDs. Adding a new service does not automatically add all its translations or search aliases.

## Resource fields

- id: stable record key; do not change it when correcting a record.
- provider/name/category: organization or network, identifiable resource title and category key.
- city: the contact location, not the full eligibility area. Phone / multiple locations and Online are access labels, not municipalities.
- service_area/eligibility_note: geographic and other eligibility limits; an office address does not establish eligibility.
- address/address_role: the published contact destination and its purpose. Directions use the published address; coordinates live separately in locations.json.
- phone/phone_role: preserve extensions. food_connection_referral identifies Second Harvest Food Connection assistance, not a distribution site's direct number.
- service_url: official details, including a deep link to the food finder where available.
- language_support: source-linked evidence records with a mode, named language codes when documented, details and source_ids.
- access_steps/hours_text/availability_note: visit instructions, source-reported timing and known enrollment notices.
- source_ids/source_checked_on: public sources and their review dates, not provider confirmation.
- provider_contacted/publication_status/remaining_checks: explicit research status.
- distribution_events: a finite food schedule snapshot with date and California local start/end time. The display hides completed events and shows up to three upcoming dates.
- directory_site_id/directory_program_ids: upstream food-finder identifiers retained after duplicate campaign consolidation.
- previous_public_source_fields: provenance retained on five refreshed records; these are historical values, not current instructions.

## Evidence modes

| Mode | Treatment |
| --- | --- |
| staff_or_volunteers | Named staff or volunteer languages can match listed support. |
| listed_method_unspecified | Named service languages can match; the method remains unspecified. |
| interpreter_languages_listed | Named interpreter languages can match; do not relabel them as staff languages. |
| interpreter_on_request_unenumerated | Separate request group; selected-language availability is unconfirmed. |
| language_assistance_on_request_unenumerated | Separate request group; method and language need confirmation. |
| multilingual_unenumerated | Separate request group; no universal language claim. |
| organization_wide_staff_languages | Request group only for the named language; office availability remains unconfirmed. |
| written_information | Written materials group, not spoken help. |
| language_materials | Books/media group, not spoken help. |
| not_documented | Excluded for a selected language unless the user opts into undocumented results. |

A general request pathway is never a guarantee that any particular language is available. The optional undocumented group also includes records documenting other languages without documenting the selected language. A stricter support filter still applies when this option is checked.

The Chinese interface scripts are separate from spoken Mandarin (cmn) and Cantonese (yue). Generic Chinese (zh) must not become a specific spoken variety. Filipino interface selection maps to the provider's Tagalog (tl) evidence. An automatically translated website is not evidence that staff speak the selected language.

## Maintenance

Check the official source, correct the existing stable ID where possible, retain field-level source references, and update the source date. Add locations only for a public service contact destination with an attributed coordinate source. Keep phone-only, confidential, administrative and unresolved destinations unmapped. The current map has 181 distinct normalized published address strings, which is not a field-verified building count.

Food entries were filtered to Santa Clara County, active/current programs and intake open to new clients. Forty closed-intake programs were excluded. Merge duplicate campaigns by site and distribution type, then check against existing entries before adding. Refresh schedule and capacity snapshots before relying on them; the application does not poll an availability API.

When changing display text, add matching translation keys to every non-English pack and update the native search index. English fallback can conceal a missing translation, so inspect the localized card. Update counts and rerun meaningful data/integration checks after changes. Official names and postal addresses may remain in their identifying form.

See ../docs/SERVICE_DIRECTORY_2026-10-23.md for the source and validation report.

## Bilingual display names

Each non-English locale pack has an organization_names mapping keyed by the exact published name before the first “ — ” in a resource title. The display labels are drafts, and the published name is retained for recognition. Update this mapping when adding a new named resource. It never changes the stored address, eligibility, language evidence or directions destination. The coverage checker verifies all current names in every pack.
