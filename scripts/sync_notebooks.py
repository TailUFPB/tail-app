#!/usr/bin/env python3
"""Import public TAIL notebooks; reject unreviewed questions before writing files."""
import argparse
import json
import re
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REPO = 'TailUFPB/processo2fase'
TOPICS = {'algorithms', 'formal', 'data', 'ml', 'nlp', 'vision', 'rl', 'open'}


def fetch(url):
    with urlopen(Request(url, headers={'User-Agent': 'TAIL-notebook-catalog'}), timeout=60) as response:
        return response.read()


def question_starts(notebook):
    found = []
    for index, cell in enumerate(notebook['cells']):
        if cell['cell_type'] != 'markdown':
            continue
        for line in ''.join(cell['source']).splitlines():
            clean = re.sub(r'[*_`]', '', line).strip()
            match = re.match(r'^#{1,6}\s+Questão\s+(\d+|Extra)\b(.*)', clean, re.I)
            if match:
                title = re.sub(r'^\s*[:—–-]\s*', '', match[2]).strip()
                found.append({'id': 'q-' + match[1].lower(), 'title': title or 'Deixe a imaginação fluir', 'startCell': index, 'extra': match[1].lower() == 'extra' or 'extra' in title.lower()})
    return found


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-dir', type=Path, help='Offline source: tree.json and <period>.ipynb')
    args = parser.parse_args()
    curation = json.loads((ROOT / 'src/data/notebooks/curation.json').read_text())
    tree = json.loads((args.source_dir / 'tree.json').read_bytes() if args.source_dir else fetch(f'https://api.github.com/repos/{REPO}/git/trees/master?recursive=1'))
    if tree.get('truncated') or not tree.get('sha') or not tree.get('tree'):
        raise ValueError('Incomplete GitHub tree')
    revision = tree['sha']
    notebooks, downloads = [], []
    for entry in tree['tree']:
        source_path = entry['path']
        if not source_path.endswith('.ipynb'):
            continue
        period = source_path.split('/')[0]
        if not re.fullmatch(r'\d{4}(?:\.[12])?', period):
            raise ValueError(f'Unrecognized period: {period}')
        raw = (args.source_dir / f'{period}.ipynb').read_bytes() if args.source_dir else fetch(f'https://raw.githubusercontent.com/{REPO}/{revision}/{source_path}')
        notebook = json.loads(raw)
        found = question_starts(notebook)
        reviewed = curation.get(period, [])
        if len(found) != len(reviewed):
            raise ValueError(f'{period}: review new/removed questions in curation.json')
        questions = []
        for actual, curated in zip(found, reviewed):
            if (actual['id'], actual['title']) != (curated['id'], curated['title']) or curated['topic'] not in TOPICS:
                raise ValueError(f'{period}: review question {actual["id"]} in curation.json')
            questions.append({**actual, **curated})
        if not questions:
            raise ValueError(f'{period}: no questions')
        notebooks.append({'period': period, 'path': source_path, 'questions': questions})
        downloads.append((period, raw))
    if {n['period'] for n in notebooks} != set(curation):
        raise ValueError('Source periods and reviewed catalog differ')
    # All inputs validated before changing the snapshot.
    dest = ROOT / 'public/notebooks'
    dest.mkdir(parents=True, exist_ok=True)
    for period, raw in downloads:
        (dest / f'{period}.ipynb').write_bytes(raw)
    catalog = {'repository': REPO, 'revision': revision, 'notebooks': sorted(notebooks, key=lambda n: n['period'], reverse=True)}
    (ROOT / 'src/data/notebooks/catalog.json').write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + '\n')
    print(f'Imported {len(notebooks)} notebooks / {sum(len(n["questions"]) for n in notebooks)} questions at {revision[:7]}')


if __name__ == '__main__':
    main()
