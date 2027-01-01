#!/usr/bin/env python3
"""Refresh the reviewed surface and climate editions from the maintained supplements."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
for family, short in [('geography-surface', 'surface'), ('geography-climate', 'climate')]:
    ident = 'grade-9-' + family + '-reviewed'
    edition = ROOT / 'content/editions' / ident
    source = ROOT / 'scripts/content/geography-depth'
    for tier in ['academic', 'revision', 'recall']:
        path = edition / (tier + '.md')
        body = path.read_text()
        supplement = (source / (short + '-' + tier + '.md')).read_text()
        if tier == 'academic':
            marker = '<!-- geography-depth:start -->'
            end = '<!-- geography-depth:end -->'
            if marker in body:
                body = body[:body.index(marker)].rstrip() + '\n\n' + body[body.index(end) + len(end):].lstrip()
            body = body.replace('## Visual model', marker + '\n\n' + supplement + '\n' + end + '\n\n## Visual model', 1)
        else:
            visual = f'![Study model for {"Shaping of Earth’s Surface" if short == "surface" else "Atmosphere and Climate"}](__GRID_BASE__/media/grid-social-{short}.svg)'
            body = supplement + '\n' + visual + '\n'
        path.write_text(body)
        published = ROOT / 'content/chapters' / (ident + '-grid-' + tier + '.md')
        old = published.read_text()
        front = old[:old.index('---\n', 4) + 4]
        refs = old[old.index('## Source references'):]
        published.write_text(front + body + '\n\n' + refs)
