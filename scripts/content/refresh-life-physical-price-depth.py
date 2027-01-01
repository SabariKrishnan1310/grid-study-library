#!/usr/bin/env python3
"""Synchronise source-based life, physical geography and market supplements."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
families = {
    'geography-life': ('life', 'grid-social-life.svg'),
    'geography-physical-india': ('physical', 'grid-supplement-geography-physical-india.svg'),
    'price-puzzle': ('price', 'grid-guide-mango-market.svg'),
}
for family, (short, visual) in families.items():
    ident = 'grade-9-' + family + '-reviewed'
    edition = ROOT / 'content/editions' / ident
    source = ROOT / 'scripts/content/life-physical-price-depth'
    for tier in ['academic', 'revision', 'recall']:
        path = edition / (tier + '.md')
        body = path.read_text()
        supplement = (source / (short + '-' + tier + '.md')).read_text()
        start, end = '<!-- life-physical-price-depth:start -->', '<!-- life-physical-price-depth:end -->'
        if tier == 'academic':
            if start in body:
                body = body[:body.index(start)].rstrip() + '\n' + body[body.index(end) + len(end):].lstrip()
            body += '\n' + start + '\n\n' + supplement + '\n' + end + '\n'
        else:
            body = supplement + '\n![Study model](__GRID_BASE__/media/' + visual + ')\n'
        path.write_text(body)
        published = ROOT / 'content/chapters' / (ident + '-grid-' + tier + '.md')
        old = published.read_text()
        front = old[:old.index('---\n', 4) + 4]
        refs = old[old.index('## Source references'):]
        published.write_text(front + body + '\n\n' + refs)
