# Project requirements agreed October 18, 2026

## Purpose and scope

Help people find community resources they can actually access in their language, understand eligibility and contact arrangements, and reach the relevant public service location. Original utility comes from verified language-support evidence, access instructions and geography. Translating a directory alone is insufficient.

The current collection has 30 entries, centered on Santa Clara County with selected nearby Bay Area programs. Keep this limited scope practical for the student's school and research workload. Internal completion target: October 25, 2026. No required work on the October 24 field-trip day.

## Full translation requirement

Selecting a language must translate all app-controlled explanatory text: navigation/headings, labels and options, buttons, results and empty states, resource descriptions, eligibility, access steps, language-support explanations, map popups, directions controls, accessible labels, dates and hours.

Keep official provider names, published postal addresses, phone numbers, route numbers and other geographic proper names identifiable, using bilingual presentation when useful. External websites and route providers control their own language. Do not claim an external English-language page has been translated merely because its link label is translated.

Target interfaces: English; Simplified Chinese; Traditional Chinese; Filipino; French; German; Hindi; Italian; Japanese; Korean; Persian; Russian; Spanish; Vietnamese.

Both Chinese writing systems are required. Written script is separate from spoken Mandarin/Cantonese support. The updated picker offers Simplified and Traditional writing, with a separate spoken-service filter. Do not treat generic Chinese evidence as confirmation of either spoken variety. Both Chinese page-body draft packs are now included; review remains pending.

Persian needs a complete right-to-left interface, not only a right-to-left native name. The draft pack, page/popup direction, map geometry isolation and readable address/phone handling are now implemented. DOM checks pass; a rendered browser check and fluent-speaker review remain pending.

## Native-name recovery requirement

Every language tile must keep the language's own name and script visible, in a stable position. Its second line changes into the currently selected interface language. This applies to every ordered pair among all 14 interface languages, not just a few example pairs. The shared picker uses standardized language display names through Intl.DisplayNames, including फ़्रेंच in Hindi. A mistaken selection must never make a person's native language disappear.

Changing languages preserves selected service/location filters. Rapid selections must settle on the most recent choice, even when an earlier translation file finishes loading later.

## Accurate access evidence

Separate services that list the selected language from providers offering language assistance with unconfirmed specific availability, and from written information/materials. Translation does not create evidence that staff speak a language. Preserve eligibility, appointments, service area and safe contact instructions. Source dates are public-page checks, not provider confirmations.

## Geography and transit

Map only suitable public contact locations. Clearly distinguish appointment offices and program venues. Keep phone, online, confidential and unconfirmed sites available in the list without misleading destination pins.

Transit is a planned core feature: people should be able to enter a starting place and understand public-transit access to the resource in their own language, without needing a personal vehicle. Include walking/transfer information when supported by the chosen routing provider. Use current routing data instead of inventing schedules or nearest-stop claims.

The present update accepts a starting address, neighborhood or station in the app and applies it to both ordinary and transit directions links for mapped public contact locations. The new form and statuses translate in every interface language, while the entered place stays unchanged. Applied origins survive language and filter changes; Clear removes them from card and popup links. The app keeps this entry in page memory rather than saving it. Route calculation and step-by-step instructions remain an external Google Maps handoff. Maps URLs document transit selection but do not document a UI-language parameter. A later embedded/provider integration must handle route presentation, language support and provider setup explicitly; origin entry is now implemented.

## Visual design

Decorate the interface later, using the student's suggestions at that time. Current changes should support function, readability and language recovery without introducing a new visual design.

## Current translation milestone

The picker has standardized secondary names across all 14 locales; the preparation checks cover all 196 ordered language transitions and preservation of all native names. These checks verify behavior and data coverage, not independent linguistic review of every name or sentence.

The page body now has English plus AI-assisted drafts for all 13 remaining interface choices, covering each selected language’s currently matching resources and map text. All 196 ordered switches exercise translated page text as well as native-name recovery. Persian RTL structure and contact isolation are included. Fluent-speaker review for every draft and a rendered Persian layout check remain pending. A language is complete only when its interface, all returned resource details, map text and important access instructions are translated and reviewed. Any new resource data must receive dictionary coverage before it is presented as translated. Recovery must work from every language into every other language.

Document AI assistance and third-party dependencies accurately. The student's actual technical work, understanding and contribution must remain clear for the Congressional App Challenge submission. Keep submission rules/deadline checks in the project requirements record and verify official submission details before uploading.
