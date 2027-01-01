#!/usr/bin/env python3
"""Extend preserved GRID source notes for the annual-only and advanced portions."""
from pathlib import Path
from html import escape
import json,re
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/supplement-lessons.json').read_text())
questions=[]
for slug,title,subject,base,sections,qa in rows:
 ident='grade-9-'+slug+'-reviewed'
 folder=ROOT/'content/editions'/ident;folder.mkdir(parents=True,exist_ok=True)
 previous=ROOT/'content/chapters'/('grade-9-'+base+'-study-grid-academic.md')
 source=previous.read_text().split('---',2)[2]
 source=source.replace('## GRID Academic Edition','',1).split('## Check your understanding')[0].split('## Source and scope')[0].strip()
 manifest=dict(id=ident,title=title,subject=subject,grade=9,board='CBSE',chapter=0,sources=[
  dict(reference='GRID preserved study edition · '+base,scope='Existing GRID study material'),
  dict(reference='GRID annual examination supplement',scope='Original worked examples and supplied annual topic scope')])
 (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
 extra='\n\n'.join('## '+h+'\n\n'+b for h,b in sections)
 academic='## Study model\n\n![Study model for '+title+'](__GRID_BASE__/media/grid-supplement-'+slug+'.svg)\n\n## Core study guide\n\n'+source+'\n\n'+extra+'\n\n## Practice with answer\n\n### '+qa[0]+'\n\n'+qa[1]+'\n'
 revision='## Revision guide\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections)+'\n\n## Visual reference\n\n![Study model for '+title+'](__GRID_BASE__/media/grid-supplement-'+slug+'.svg)\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n'
 recall='## Recall checklist\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n![Study model for '+title+'](__GRID_BASE__/media/grid-supplement-'+slug+'.svg)\n\n## Test yourself\n\n'+qa[0]+'\n'
 # Include the preserved core definitions in the compressed mathematics and
 # science editions as well as the annual supplement. Otherwise a revision
 # could contain only two worked extensions and omit the basic rules.
 if slug.startswith(('math-', 'science-')):
  core=[]
  for part in re.split(r'^## ',source,flags=re.M)[1:]:
   heading,_,body=part.partition('\n')
   body=body.strip()
   if heading != 'Worked application' and body:
    core.append((heading,body))
  core=[(h,b) for h,b in core if h not in {h for h,b in sections}]
  core_revision='\n\n'.join('- **'+h+'** — '+b for h,b in core)
  core_recall='\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in core)
  revision=revision.replace('## Revision guide\n\n','## Revision guide\n\n'+core_revision+'\n\n',1)
  recall=recall.replace('## Recall checklist\n\n','## Recall checklist\n\n'+core_recall+'\n\n',1)
 for tier,body in [('academic',academic),('revision',revision),('recall',recall)]:(folder/(tier+'.md')).write_text(body)
 labels=[title, *[h for h,b in sections]]
 # Keep long headings inside their boxes, with full labels in the accessible title.
 labels=[title if len(title)<46 else 'Core study guide',*[h for h,b in sections][:3]]
 nodes=[]
 for i,label in enumerate(labels):
  y=22+i*68
  nodes.append(f'<rect x="35" y="{y}" width="450" height="47" rx="9" fill="{["#dceaff","#d7eee8","#e6e0f9","#f5e7d1"][i]}" stroke="#42617e"/><text x="260" y="{y+30}" text-anchor="middle" font-size="17" fill="#172a43">{escape(label)}</text>')
  if i<len(labels)-1:nodes.append(f'<path d="M260 {y+47} v20" stroke="#167a78" stroke-width="2"/>')
 height=34+len(labels)*68
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 {height}" role="img" font-family="Arial,sans-serif"><title>{escape(title)}</title><rect width="520" height="{height}" rx="12" fill="#f4f8ff"/>'+''.join(nodes)+'</svg>\n'
 (ROOT/'public/media'/('grid-supplement-'+slug+'.svg')).write_text(svg)
 questions.append(dict(id='grid-supplement-'+slug,subject=subject,topic=title,chapter=ident+'-grid-academic',difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=[qa[1],'Show the reasoning or evidence that connects the answer to the question.']))
(ROOT/'lib/supplement-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const supplementQuestions: PracticeQuestion[] = '+json.dumps(questions,ensure_ascii=False,indent=2)+';\n')
