# Research data and matching

services.json contains research drafts, not a comprehensive directory. Public sources were reviewed on October 15, 2026, Pacific time. No provider was contacted; all coordinates remain null until checked.

## Main fields

- id: stable identifier for the program record.
- category: work, legal_advocacy, or benefits_health_access.
- service_area: area served; it is separate from an office's city.
- address_role: tells whether the address is a published service office or an administrative address.
- language_support: one or more evidence-based language/support entries.
- language_support[].languages: spoken-language identifiers when a list is documented; an empty list means not enumerated, not all languages.
- language_support[].mode: how to interpret that evidence.
- eligibility_note: restrictions the user needs to see before following a result.
- access_steps: short summaries linked back to official information.
- source_checked_on: when the webpage was checked; not a provider confirmation date.
- remaining_checks: research to finish before publishing the record.

## Support modes

| Mode | Result behavior |
| --- | --- |
| staff_or_volunteers | Can match a listed language; show the method without promising availability at a particular time. |
| listed_method_unspecified | Can show a documented language listing, with the help method marked unspecified. |
| interpreter_on_request_unenumerated | Show separately as a possible interpreter pathway; do not claim every language is confirmed. |
| written_information | Match users seeking written resources; keep separate from conversational assistance. |

A helpful order is documented language-specific assistance, followed by clearly marked interpreter-request pathways and written resources relevant to the user. Do not silently upgrade unknown support into a verified match.

languages.json registers interface preferences separately. Chinese script choices must not decide Mandarin versus Cantonese. Preserve a provider's Tagalog label even when the interface option is Filipino. Punjabi appears in one provider's source even though it is outside the requested interface list; keep that fact rather than deleting it.

When adding a record, retain field-level source_ids, explicit unknowns and the correct program scope. Do not copy an organization's language claim onto unrelated services or branches.
