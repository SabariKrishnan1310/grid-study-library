#!/usr/bin/env python3
"""Create or refresh only the GRID-authored science edition sources from reviewed lessons."""
from pathlib import Path
import json, sys
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/ai-lessons.json').read_text())
tiers_path=ROOT/"scripts/content/ai-project-data-tiers.json"
custom=json.loads(tiers_path.read_text())
for slug,title,source,labels,sections,qa in rows:
    if len(sys.argv)>1 and slug not in sys.argv[1:]: continue
    subject='Artificial Intelligence'
    ident='grade-9-ai-'+slug+'-reviewed'
    folder=ROOT/'content/editions'/ident; folder.mkdir(parents=True,exist_ok=True)
    manifest=dict(id=ident,title=title,subject=subject,grade=9,board='CBSE',chapter=0,sources=[
        dict(reference=f'Entrar AI assignment {source}',scope='School handout used to determine scope'),
        dict(reference='GRID original worked examples and diagrams',scope='Explanations and teaching models')])
    (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    pic=f'![{title} teaching diagram: '+', '.join(labels)+f'](__GRID_BASE__/media/grid-ai-{slug}.svg)'
    academic='## Visual model\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+b for h,b in sections)+'\n\n## Check and explain\n\n### '+qa[0]+'\n\n'+qa[1]+'\n'
    revision='## Revision guide\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections if h!='Worked example')+'\n\n'+pic+'\n\n## Check your understanding\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n'
    recall='## Recall checklist\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n'+pic+'\n\n## Recall question\n\n'+qa[0]+'\n'
    if slug in custom:
        revision=custom[slug]['revision']+'\n\n'+pic+'\n'
        recall=custom[slug]['recall']+'\n\n'+pic+'\n'
        manifest['sources'][0]['scope']='Supplied CBSE/Intel AI Facilitator Handbook, Units '+('1.1–1.3' if slug=='project' else '2.1–2.3')
        manifest['sources'].append(dict(reference='CBSE Class IX Artificial Intelligence 2026–27 curriculum, pp. '+('4–6' if slug=='project' else '7'),url='https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf',scope='Curricular learning outcomes'))
        (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    for tier,body in [('academic',academic),('revision',revision),('recall',recall)]:
        (folder/(tier+'.md')).write_text(body)

# The mathematics family has a separately maintained, source-expanded treatment.
import subprocess, sys
if len(sys.argv)==1: subprocess.run([sys.executable, str(ROOT / "scripts/content/refresh-ai-math.py")], check=True)

if len(sys.argv)==1 or "generative" in sys.argv[1:]:
    if len(sys.argv)==1: subprocess.run([sys.executable, str(ROOT / "scripts/content/refresh-ai-generative.py")], check=True)

# The Python family has its own source-expanded treatment.
if len(sys.argv)==1 or "python" in sys.argv[1:]:
    if len(sys.argv)==1: subprocess.run([sys.executable, str(ROOT / "scripts/content/refresh-ai-python.py")], check=True)
