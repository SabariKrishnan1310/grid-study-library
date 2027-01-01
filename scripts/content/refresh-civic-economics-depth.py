#!/usr/bin/env python3
"""Synchronise source-based civic and economics supplements with reviewed chapters."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
families = {
    'civics-democracy': 'democracy',
    'civics-democracy-old': 'democracy-old',
    'civics-elections': 'elections',
    'economics-choice': 'choice',
}
visuals = {
    'democracy': 'grid-social-democracy.svg',
    'democracy-old': 'grid-supplement-civics-democracy-old.svg',
    'elections': 'grid-social-elections.svg',
    'choice': 'grid-guide-ppc.svg',
}
for family, short in families.items():
    ident = 'grade-9-' + family + '-reviewed'
    edition = ROOT / 'content/editions' / ident
    source = ROOT / 'scripts/content/civic-economics-depth'
    for tier in ['academic', 'revision', 'recall']:
        path = edition / (tier + '.md')
        body = path.read_text()
        supplement = (source / (short + '-' + tier + '.md')).read_text()
        start, end = '<!-- civic-economics-depth:start -->', '<!-- civic-economics-depth:end -->'
        if tier == 'academic':
            if start in body:
                body = body[:body.index(start)].rstrip() + '\n' + body[body.index(end) + len(end):].lstrip()
            body += '\n' + start + '\n\n' + supplement + '\n' + end + '\n'
        else:
            body = supplement + '\n![Study model](__GRID_BASE__/media/' + visuals[short] + ')\n'
        path.write_text(body)
        published = ROOT / 'content/chapters' / (ident + '-grid-' + tier + '.md')
        old = published.read_text()
        front = old[:old.index('---\n', 4) + 4]
        refs = old[old.index('## Source references'):]
        published.write_text(front + body + '\n\n' + refs)
