#!/usr/bin/env python3
"""Refresh the two reviewed history editions from their maintained depth supplements."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
for family, short in [('history-early', 'early'), ('history-state', 'state')]:
    ident = 'grade-9-' + family + '-reviewed'
    edition = ROOT / 'content/editions' / ident
    source = ROOT / 'scripts/content/history-depth'
    for tier in ['academic', 'revision', 'recall']:
        path = edition / (tier + '.md')
        body = path.read_text()
        supplement = (source / (short + '-' + tier + '.md')).read_text()
        if tier == 'academic':
            # The marker makes the expansion idempotent.
            marker = '<!-- history-depth:start -->'
            end = '<!-- history-depth:end -->'
            if marker in body:
                body = body[:body.index(marker)].rstrip() + '\n\n' + body[body.index(end) + len(end):].lstrip()
            insertion = marker + '\n\n' + supplement + '\n' + end + '\n\n'
            body = body.replace('## Visual model', insertion + '## Visual model', 1)
        else:
            visual = ('![Study model for State and Society up to 1000 CE](__GRID_BASE__/media/grid-social-history-state.svg)' if short == 'state' else '![Broad changes from foraging to urban life](__GRID_BASE__/media/grid-social-early.svg)')
            body = supplement + '\n' + visual + '\n'
        path.write_text(body)
        published = ROOT / 'content/chapters' / (ident + '-grid-' + tier + '.md')
        old = published.read_text()
        front = old[:old.index('---\n', 4) + 4]
        refs = old[old.index('## Source references'):]
        published.write_text(front + body + '\n\n' + refs)
