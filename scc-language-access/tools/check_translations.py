"""Check finite resource and interface translation coverage. Uses Python only.

Run from the app folder: python tools/check_translations.py
This detects missing keys, not translation fluency or provider availability.
"""
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys

APP = Path(__file__).resolve().parents[1]
data = json.loads((APP / 'data/services.json').read_text(encoding='utf-8'))
locations = json.loads((APP / 'data/locations.json').read_text(encoding='utf-8'))
keys = defaultdict(set)

def add(value, origin):
    if isinstance(value, str) and value:
        keys[value].add(origin)

for service in data['services']:
    for field in ['name', 'summary', 'eligibility_note', 'hours_text', 'address_role', 'service_area', 'city', 'availability_note']:
        add(service.get(field), service['id'] + ':' + field)
    for value in service.get('access_steps', []):
        add(value, service['id'] + ':access_steps')
    for support in service.get('language_support', []):
        add(support.get('details'), service['id'] + ':language_support')
for source in data['sources']:
    add(source.get('title'), 'source:' + source['id'])
for location in locations['locations']:
    add(location.get('visit_note'), 'map:' + location['service_id'])
for value in data['categories'].values():
    add(value, 'category')
for value in data['language_names'].values():
    add(value, 'language_name')

class InterfaceParser(HTMLParser):
    def handle_starttag(self, _tag, attributes):
        attrs = dict(attributes)
        for field in ['data-i18n', 'data-i18n-aria-label']:
            add(attrs.get(field), 'interface:' + field)

InterfaceParser().feed((APP / 'index.html').read_text(encoding='utf-8'))
# Include literal translation requests in application modules. Fields, mode
# labels, templates and dynamically composed output are also exercised by the
# separate integration harness, documented in the test results.
literal = r'"((?:[^"\\]|\\.)*)"'
for filename in APP.glob('*.js'):
    if filename.name == 'resource-search.js':
        continue
    text = filename.read_text(encoding='utf-8')
    for pattern in [r'\bt\(\s*' + literal, r'\belement\(\s*' + literal + r'\s*,\s*' + literal]:
        for match in re.finditer(pattern, text):
            value = json.loads('"' + match.groups()[-1] + '"')
            add(value, filename.name)

errors = []
counts = {}
organization_names = {service['name'].split(' — ', 1)[0] for service in data['services']}
placeholders = lambda text: set(re.findall(r'\{([A-Za-z_]+)\}', text))
for filename in sorted((APP / 'data/locales').glob('*.json')):
    pack = json.loads(filename.read_text(encoding='utf-8'))
    locale = filename.stem
    assert pack['locale'] == locale
    texts = pack['texts']
    labels = pack.get('organization_names', {})
    missing_names = [name for name in organization_names if not isinstance(labels.get(name), str) or not labels[name].strip()]
    for name in missing_names:
        errors.append({'locale': locale, 'missing_organization_name': name})
    missing = [key for key in keys if not isinstance(texts.get(key), str) or not texts[key].strip()]
    for key in missing:
        errors.append({'locale': locale, 'missing': key, 'used_by': sorted(keys[key])})
    for key, value in texts.items():
        if placeholders(key) != placeholders(value):
            errors.append({'locale': locale, 'placeholder_mismatch': key})
    counts[locale] = {'required_keys': len(keys), 'missing': len(missing), 'organization_names': len(organization_names), 'missing_organization_names': len(missing_names)}

report = {'passed': not errors, 'resource_listings': len(data['services']),
          'non_english_packs': len(counts), 'counts': counts, 'errors': errors,
          'limits': 'Key and placeholder checks only. Official names and postal addresses may retain original spelling. Fluent-speaker and rendered-browser review are separate.'}
print(json.dumps(report, ensure_ascii=False, indent=2))
sys.exit(0 if not errors else 1)
