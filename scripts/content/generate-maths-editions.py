#!/usr/bin/env python3
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/maths-lessons.json').read_text())
checks=json.loads((ROOT/'scripts/content/diagnostic-checks.json').read_text())
for slug,title,source,kind,labels,sections,qa in rows:
    ident='grade-9-maths-'+slug+'-reviewed'
    folder=ROOT/'content/editions'/ident;folder.mkdir(parents=True,exist_ok=True)
    manifest=dict(id=ident,title=title,subject='Mathematics',grade=9,board='CBSE',chapter=0,sources=[
      dict(reference='Entrar Mathematics assignment '+source,scope='School chapter worksheet or chapter material'),
      dict(reference='GRID original worked examples and diagrams',scope='Explanations and teaching models')])
    (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    pic=f'![{title} visual model: '+', '.join(labels)+f'](__GRID_BASE__/media/grid-maths-{slug}.svg)'
    academic='## Visual model\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+b for h,b in sections)+'\n\n## Check and explain\n\n### '+qa[0]+'\n\n'+qa[1]+'\n'
    revision='## Revision guide\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections if h!='Worked example')+'\n\n'+pic+'\n\n## Worked check\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n'
    recall='## Recall checklist\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n'+pic+'\n\n## Test yourself\n\n'+qa[0]+'\n'
    if (ROOT/('scripts/content/'+slug+'-supplement.md')).exists():
        academic += '\n' + (ROOT/('scripts/content/'+slug+'-supplement.md')).read_text()
    if slug == 'perimeter-area':
        academic += '\n' + (ROOT/'scripts/content/perimeter-supplement.md').read_text()
    question, explanation = checks[slug]
    academic += '\n## Diagnose a misconception\n\n'+question+'\n\n**Reasoning:** '+explanation+'\n'
    for tier in ('revision','recall'):
        extra = ROOT/('scripts/content/'+slug+'-'+tier+'-supplement.md')
        if extra.exists():
            if tier == 'revision': revision += '\n' + extra.read_text()
            else: recall += '\n' + extra.read_text()
    for tier,body in [('academic',academic),('revision',revision),('recall',recall)]:
        (folder/(tier+'.md')).write_text(body)

# Refresh the source-expanded probability family after the base editions.
import subprocess, sys
subprocess.run([sys.executable, str(ROOT / "scripts/content/refresh-maths-probability.py")], check=True)
