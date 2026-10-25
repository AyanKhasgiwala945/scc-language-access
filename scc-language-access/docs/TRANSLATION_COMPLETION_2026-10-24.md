# Resource translation completion — October 24, 2026

The user noticed English words and paragraphs within non-English resource cards. The earlier collection had translated only fields relevant to each language at the time; expanding the directory and optionally exposing other language evidence revealed those gaps.

This update adds 1,864 missing mappings across 13 non-English packs, including older eligibility text, safe callback instructions, hours, access steps, source headings and map notes. Existing dictionary entries were retained except for explicit Monday–Friday wording and descriptive glosses on selected official names. The Hindi label for French and native tile names are unchanged. Missing-key coverage now includes all 221 resources in every interface choice, rather than only each language's default matches.

The localization helper previously knew fewer service languages than the expanded data. Arabic, Turkish, Tongan, Portuguese, Burmese, Dari and Pashto now use their translated names instead of raw codes. Newly translated titles and descriptions were appended to the local search index while preserving curated aliases such as 山景城, माउंटेन व्यू and jornalero. Asset versions changed to avoid serving stale dictionaries from the browser cache.

The resource dataset, language evidence, source review dates, 194 map entries and all default result totals remain unchanged. Translation does not add a provider language claim. The 221 listings still represent an incomplete, food-weighted directory snapshot.

The included Python coverage checker catches missing finite resource/UI keys and placeholder mismatches. The runtime audit covers all 221 cards and 194 map entries in all 13 non-English interfaces, including optional undocumented results. The existing integration and search compatibility suites are also retained as checks. Refer to TRANSLATION_TEST_RESULTS.json for actual results.

Public translation drafts were produced with AI assistance. No fluent-speaker approval, provider contact or rendered-browser test is claimed. Official names, addresses and quoted external labels remain recognizable. The student should complete the installation guide's browser checks and record their actual observations.
