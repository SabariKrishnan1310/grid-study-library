#!/usr/bin/env python3
"""Build original GRID grammar and writing study editions and visual models."""
from pathlib import Path
from html import escape
import json,base64
root=Path(__file__).resolve().parents[2]
criteria=json.loads((root/"scripts/content/language-criteria.json").read_text())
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
 if slug == 'art-portrait':
  svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" role="img" font-family="Arial,sans-serif"><title>Portrait construction, light and refinement</title><rect width="600" height="300" rx="14" fill="#f4f8ff"/>
  <g transform="translate(100 15)" fill="none" stroke="#42617e" stroke-width="2"><ellipse cx="0" cy="105" rx="52" ry="72"/><path d="M-47 125 Q-40 164 0 190 Q40 164 47 125"/><g stroke="#167a78" stroke-dasharray="5 4"><path d="M0 30 V190 M-51 105 H51 M-38 142 H38 M-29 164 H29"/></g></g>
  <g transform="translate(300 15)" stroke="#42617e" stroke-width="2"><ellipse cy="105" rx="52" ry="72" fill="#e1eafa"/><path d="M-47 125 Q-40 164 0 190 Q40 164 47 125" fill="#e1eafa"/><path d="M0 33 C46 42 66 110 47 125 Q40 164 0 190 Q20 130 0 33" fill="#667e9c"/><path d="M-39 13 l15 18 m-8 -3 8 3 -1 -8" fill="none" stroke="#167a78" stroke-width="3"/></g>
  <g transform="translate(500 15)" stroke="#42617e" stroke-width="2" fill="none"><path d="M-48 105 Q-52 30 0 33 Q52 30 48 105 Q55 147 0 190 Q-55 147 -48 105Z" fill="#e1eafa"/><path d="M-35 104 q13 -10 26 0 q-13 7 -26 0 M9 104 q13 -10 26 0 q-13 7 -26 0 M0 109 l-7 32 13 0 M-18 160 q18 8 36 0"/><circle cx="-22" cy="103" r="3" fill="#42617e"/><circle cx="22" cy="103" r="3" fill="#42617e"/></g>
  <g fill="#172a43" font-size="15" text-anchor="middle"><text x="100" y="243">Construction</text><text x="300" y="243">Light and shadow</text><text x="500" y="243">Refinement</text><text x="300" y="278">Illustrative front view · adjust for the subject and angle</text></g></svg>
"""
 if slug == 'sanskrit-r3':
  svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 260" role="img"><title>Traditional Sanskrit articulation groups</title>'+style+'<rect width="560" height="260" rx="14" fill="#f4f8ff"/>'
  for i,(place,letters) in enumerate([('कण्ठ','क ख ग घ ङ'),('तालु','च छ ज झ ञ'),('मूर्धा','ट ठ ड ढ ण'),('दन्त','त थ द ध न'),('ओष्ठ','प फ ब भ म')]):
   y=12+i*47
   svg+=f'<rect x="16" y="{y}" width="528" height="39" rx="7" fill="{["#dceaff","#d7eee8","#e6e0f9","#f5e7d1","#dceaff"][i]}"/><g fill="#172a43" font-size="19"><text x="38" y="{y+27}">{place}</text><text x="220" y="{y+27}">{letters}</text></g>'
  svg+='</svg>'
 (root/'public/media'/f'grid-{slug}-reviewed.svg').write_text(svg)
 questions.append(dict(id=f'grid-{slug}-written',subject=subject,topic=title,chapter=ident+'-grid-academic',difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=criteria['grid-'+slug+'-written'],grammar='grammar' in slug))
(root/'lib/grammar-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const grammarQuestions: PracticeQuestion[] = '+json.dumps(questions,ensure_ascii=False,indent=2)+';\n')
