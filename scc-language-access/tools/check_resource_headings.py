"""Audit all resource headings, including unchanged English translations.

Run from the app folder: python tools/check_resource_headings.py
These checks find fallback, consistency and script problems. They cannot certify
translation fluency, official translated names, or service availability.
"""
from pathlib import Path
from collections import Counter
import json
import re
import sys

APP = Path(__file__).resolve().parents[1]
services = json.loads((APP / 'data/services.json').read_text(encoding='utf-8'))['services']
names = {s['name'].split(' — ', 1)[0] for s in services}
native_scripts = {
    'hi': r'[\u0900-\u097f]',
    'zh-Hans': r'[\u3400-\u9fff]',
    'zh-Hant': r'[\u3400-\u9fff]',
    'ja': r'[\u3040-\u30ff\u3400-\u9fff]',
    'ko': r'[\uac00-\ud7af]',
    'fa': r'[\u0600-\u06ff]',
    'ru': r'[\u0400-\u04ff]',
}
# Retained provider acronyms are not sentences requiring translation.
acronym_only_names = {'AACI', 'VTA', 'C.O.M.E.'}
# Reviewed identifying names retained in Latin-script interfaces. The service
# after the em dash is still translated. Do not silently add a new exception.
latin_brands = {
    'ASIAN, Inc.', 'Second Harvest', 'Maitri', 'AACI', 'Next Door Solutions',
    'Community Solutions', 'Project Sentinel', 'Mountain View', 'VTA ACCESS',
    'Sacred Heart', 'VTA', 'work2future', 'Sourcewise',
    'Rebuilding Together Silicon Valley', 'NOVAworks', 'C.O.M.E.', 'El Buen Pastor',
    'Ohlone Chynoweth Commons', "Martha's Kitchen", 'La Comida de California',
    'POSSO', "Hope's Corner", 'Operation Share', 'Community Cycles',
    'Acts Of Courage', 'Fellowship Plaza',
}
# Latin initials, technical/program acronyms and one retained Chinese-interface
# brand are intentional; complete English program phrases are not.
native_latin_tokens = {'AACI', 'VTA', 'FIRST', 'ICAN', 'WIC', 'HICAP', 'HEAP', 'IHSS', 'FUHSD', 'CC',
    'STEAM', 'CTN', 'PAL', 'C', 'O', 'M', 'E', 'P', 'A', 'B', 'R'}
english_programs = ["Asian Women's Home", 'Food Connection', 'Park-It Market',
    'Free groceries', 'Ready-to-eat meals', 'McKee Clinic', 'Family resource center']
errors, counts = [], {}
for path in sorted((APP / 'data/locales').glob('*.json')):
    code = path.stem
    pack = json.loads(path.read_text(encoding='utf-8'))
    texts, labels = pack['texts'], pack.get('organization_names', {})
    retained = []
    for name in sorted(names):
        label = labels.get(name, '')
        if not isinstance(label, str) or not label.strip():
            errors.append({'locale': code, 'missing_name': name})
            continue
        if code in native_scripts:
            if name not in acronym_only_names and not re.search(native_scripts[code], label):
                errors.append({'locale': code, 'name_not_in_local_script': name})
        elif label == name and name not in latin_brands:
            errors.append({'locale': code, 'unreviewed_unchanged_name': name})
        if label == name:
            retained.append(name)
    for service in services:
        original = service['name']
        title = texts.get(original, '')
        name, suffix = original.split(' — ', 1)
        if not isinstance(title, str) or not title.strip():
            errors.append({'locale': code, 'missing_title': service['id']})
            continue
        if title == original:
            errors.append({'locale': code, 'unchanged_english_title': service['id']})
        if ' — ' not in title:
            errors.append({'locale': code, 'missing_service_label': service['id']})
            continue
        local_name = labels.get(name, '')
        if not title.startswith(local_name + ' — '):
            errors.append({'locale': code, 'name_title_inconsistent': service['id']})
        local_suffix = title[len(local_name + ' — '):]
        if not local_suffix.strip() or local_suffix == suffix:
            errors.append({'locale': code, 'untranslated_service_label': service['id']})
        for phrase in english_programs:
            if phrase.lower() in title.lower():
                errors.append({'locale': code, 'english_program_in_first_row': service['id'], 'phrase': phrase})
        if code in native_scripts:
            if not re.search(native_scripts[code], local_suffix):
                errors.append({'locale': code, 'service_label_not_in_local_script': service['id']})
            words = set(re.findall(r'[A-Za-z]+', title)) - native_latin_tokens
            if words:
                errors.append({'locale': code, 'unreviewed_latin_words': service['id'], 'words': sorted(words)})
        if '<' in title or '>' in title:
            errors.append({'locale': code, 'markup_in_title': service['id']})
    counts[code] = {'full_headings': len(services), 'name_labels': len(names),
        'retained_identifying_names': retained,
        'unchanged_full_english_titles': sum(texts.get(s['name']) == s['name'] for s in services)}

report = {'passed': not errors, 'resource_listings': len(services), 'non_english_locales': len(counts),
    'full_heading_checks': len(services) * len(counts), 'name_label_checks': len(names) * len(counts),
    'counts': counts, 'errors': errors,
    'limits': 'Completeness, English fallthrough, component consistency and script checks only; fluent-speaker verification remains pending. Names are display readings/descriptions, not certified official translated names.'}
print(json.dumps(report, ensure_ascii=False, indent=2))
sys.exit(0 if report['passed'] else 1)
