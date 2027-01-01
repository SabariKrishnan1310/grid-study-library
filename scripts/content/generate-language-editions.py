#!/usr/bin/env python3
"""Generate French and Sanskrit GRID sources and original visual study aids."""
from pathlib import Path
from html import escape
import json,base64
ROOT=Path(__file__).resolve().parents[2]
font=base64.b64encode((ROOT/'public/fonts/grid-devanagari.woff2').read_bytes()).decode()
criteria=json.loads((ROOT/"scripts/content/language-criteria.json").read_text())
questions=[]
for lang in ['french','sanskrit']:
 rows=json.loads((ROOT/f'scripts/content/{lang}-lessons.json').read_text())
 for slug,title,labels,sections,qa in rows:
  ident=f'grade-9-{lang}-{slug}-reviewed'
  folder=ROOT/'content/editions'/ident;folder.mkdir(parents=True,exist_ok=True)
  url=('https://cbsefrench.com/cbseResources/gradesIX_X/entreJeunes1/0B_Contents.pdf' if lang=='french' else 'https://cbseacademic.nic.in/web_material/publication/Sanskrit-Manika_2022-IX.pdf')
  ref='Entre Jeunes I · CBSE French contents' if lang=='french' else 'CBSE Manika Class IX · 2022'
  if lang=='french' and slug=='achats':
   url='https://cbsefrench.com/cbseResources/gradesIX_X/entreJeunes1/00EntreJeunes1_FullBook.pdf#page=105'
   ref='Entre Jeunes I · Leçon 8, pp. 96–101'
  manifest=dict(id=ident,title=title,subject=lang.title(),grade=9,board='CBSE',chapter=0,sources=[dict(reference=ref,url=url,scope='Textbook scope and lesson objectives'),dict(reference='GRID original explanations and practice',scope='Study paraphrases and original exercises')])
  (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
  pic=f'![{title} · '+', '.join(labels)+f'](__GRID_BASE__/media/grid-{lang}-{slug}.svg)'
  bodies={
   'academic':'## Visual model\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+b for h,b in sections)+'\n\n## Practice with answers\n\n### '+qa[0]+'\n\n'+qa[1]+'\n',
   'revision':'## Revision guide\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections)+'\n\n'+pic+'\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n',
   'recall':'## Recall checklist\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n'+pic+'\n\n## Test yourself\n\n'+qa[0]+'\n'
  }
  for tier,body in bodies.items():(folder/(tier+'.md')).write_text(body)
  nodes=[]
  for i,label in enumerate(labels):
   y=22+i*72
   nodes.append(f'<rect x="28" y="{y}" width="464" height="48" rx="10" fill="{["#dceaff","#d7eee8","#e6e0f9"][i]}" stroke="#42617e"/><text x="260" y="{y+31}" font-size="17" text-anchor="middle" fill="#172a43">{escape(label)}</text>')
   if i<2:nodes.append(f'<path d="M260 {y+48} v17 m-5 -5 l5 5 5 -5" stroke="#167a78" stroke-width="2" fill="none"/>')
  style=('<style>@font-face{font-family:GridHindi;src:url(data:font/woff2;base64,'+font+') format("woff2")}text{font-family:GridHindi,sans-serif}</style>' if lang=='sanskrit' else '')
  svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 224" role="img"><title>'+escape(title)+'</title>'+style+'<rect width="520" height="224" rx="14" fill="#f4f8ff"/>'+''.join(nodes)+'</svg>\n'
  (ROOT/'public/media'/f'grid-{lang}-{slug}.svg').write_text(svg)
  questions.append(dict(id=f'grid-{lang}-{slug}-written',subject=lang.title(),topic=title,chapter=ident+'-grid-academic',difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=criteria['grid-'+lang+'-'+slug+'-written'],grammar=lang=='french'))
(ROOT/'lib/language-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const languageQuestions: PracticeQuestion[] = '+json.dumps(questions,ensure_ascii=False,indent=2)+';\n')
