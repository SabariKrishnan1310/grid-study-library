#!/usr/bin/env python3
"""Build original GRID grammar and writing study editions and visual models."""
from pathlib import Path
from html import escape
import json,base64
root=Path(__file__).resolve().parents[2]
questions=[]
for slug,title,subject,labels,sections,qa in json.loads((root/'scripts/content/grammar-lessons.json').read_text()):
 ident=f'grade-9-{slug}-reviewed'
 folder=root/'content/editions'/ident
 folder.mkdir(parents=True,exist_ok=True)
 manifest=dict(id=ident,title=title,subject=subject,grade=9,board='CBSE',chapter=0,sources=[dict(reference='Supplied Grade IX examination portions',scope='Scope of grammar, reading and writing skills'),dict(reference='GRID original explanations and practice',scope='Original rules, examples and study guidance')])
 (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
 pic=f'![{title} · study sequence](__GRID_BASE__/media/grid-{slug}-reviewed.svg)'
 bodies={
 'academic':'## Visual model\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+b for h,b in sections)+'\n\n## Practice with answers\n\n### '+qa[0]+'\n\n'+qa[1]+'\n',
 'revision':'## Revision guide\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections)+'\n\n'+pic+'\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n',
 'recall':'## Recall checklist\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n'+pic+'\n\n## Test yourself\n\n'+qa[0]+'\n'
 }
 for tier,body in bodies.items():(folder/(tier+'.md')).write_text(body)
 fontname={'Hindi':'devanagari','Sanskrit':'devanagari','Kannada':'kannada'}.get(subject)
 style=''
 if fontname:
  data=base64.b64encode((root/f'public/fonts/grid-{fontname}.woff2').read_bytes()).decode()
  style='<style>@font-face{font-family:GridScript;src:url(data:font/woff2;base64,'+data+') format("woff2")}text{font-family:GridScript,sans-serif}</style>'
 nodes=[]
 for i,label in enumerate(labels):
  y=22+i*72
  nodes.append(f'<rect x="28" y="{y}" width="464" height="48" rx="10" fill="{["#dceaff","#d7eee8","#e6e0f9"][i]}" stroke="#42617e"/><text x="260" y="{y+31}" font-size="17" text-anchor="middle" fill="#172a43">{escape(label)}</text>')
  if i<2:nodes.append(f'<path d="M260 {y+48} v17 m-5 -5 l5 5 5 -5" stroke="#167a78" stroke-width="2" fill="none"/>')
 svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 224" role="img"><title>'+escape(title)+'</title>'+style+'<rect width="520" height="224" rx="14" fill="#f4f8ff"/>'+''.join(nodes)+'</svg>\n'
 (root/'public/media'/f'grid-{slug}-reviewed.svg').write_text(svg)
 questions.append(dict(id=f'grid-{slug}-written',subject=subject,topic=title,chapter=ident+'-grid-academic',difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=[qa[1],'Apply the relevant rule or method.'],grammar='grammar' in slug))
(root/'lib/grammar-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const grammarQuestions: PracticeQuestion[] = '+json.dumps(questions,ensure_ascii=False,indent=2)+';\n')
