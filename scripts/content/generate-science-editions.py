#!/usr/bin/env python3
"""Create or refresh only the GRID-authored science edition sources from reviewed lessons."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/science-lessons.json').read_text())
checks=json.loads((ROOT/'scripts/content/diagnostic-checks.json').read_text())
for slug,title,subject,source,labels,sections,qa in rows:
    ident='grade-9-'+subject.lower()+'-'+slug+'-reviewed'
    folder=ROOT/'content/editions'/ident; folder.mkdir(parents=True,exist_ok=True)
    manifest=dict(id=ident,title=title,subject=subject,grade=9,board='CBSE',chapter=0,sources=[
        dict(reference=f'Entrar {subject} assignment {source}',scope='School handout used to determine scope'),
        dict(reference='GRID original worked examples and diagrams',scope='Explanations and teaching models')])
    (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    pic=f'![{title} teaching diagram: '+', '.join(labels)+f'](__GRID_BASE__/media/grid-science-{slug}.svg)'
    academic='## Visual model\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+b for h,b in sections)+'\n\n## Check and explain\n\n### '+qa[0]+'\n\n'+qa[1]+'\n'
    revision='## Revision guide\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections if h!='Worked example')+'\n\n'+pic+'\n\n## Check your understanding\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n'
    recall='## Recall checklist\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n'+pic+'\n\n## Recall question\n\n'+qa[0]+'\n'
    if (ROOT/('scripts/content/'+slug+'-supplement.md')).exists():
        academic += '\n' + (ROOT/('scripts/content/'+slug+'-supplement.md')).read_text()
    question, explanation = checks[slug]
    academic += '\n## Diagnose a misconception\n\n'+question+'\n\n**Reasoning:** '+explanation+'\n'
    for tier in ('revision','recall'):
        extra = ROOT/('scripts/content/'+slug+'-'+tier+'-supplement.md')
        if extra.exists():
            if tier == 'revision': revision += '\n' + extra.read_text()
            else: recall += '\n' + extra.read_text()
    for tier,body in [('academic',academic),('revision',revision),('recall',recall)]:
        (folder/(tier+'.md')).write_text(body)
