#!/usr/bin/env python3
"""Publishable source editions for the supplied Kannada literature portion."""
from pathlib import Path
from html import escape
import base64,json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/kannada-lessons.json').read_text())
font=base64.b64encode((ROOT/'public/fonts/grid-kannada.woff2').read_bytes()).decode()
for slug,title,source,labels,sections,qa in rows:
    ident='grade-9-kannada-'+slug+'-reviewed'
    folder=ROOT/'content/editions'/ident;folder.mkdir(parents=True,exist_ok=True)
    ref=dict(reference='Entrar Kannada assignment '+source,scope='School worksheet and study questions')
    if slug in ('jayapura','teacher'):
        ref=dict(reference='KSEEB Grade IX Kannada First Language · '+title,url='https://cdn1.byjus.com/wp-content/uploads/2022/09/KSEEB-Class-9-Kannada-1st-Language-Textbook.pdf',scope='Matching-title textbook scan, PDF pages '+('24–28' if slug=='jayapura' else '47–52')+'; school edition unconfirmed')
    if source=='9_II_KAN': ref=dict(reference='AECS Mysore Grade IX Kannada · Parivala',url='https://www.aecsmysore.edu.in/HH/9_II_KAN.pdf')
    if source=='reference': ref=dict(reference='Grade IX Kannada · Gunasagari Pandaribai study questions',url='https://www.scribd.com/document/1058147533/9th-LBA-Kannada',scope='Study questions; verify details against the school edition')
    manifest=dict(id=ident,title=title,subject='Kannada',grade=9,board='CBSE',chapter=0,sources=[ref,dict(reference='GRID original explanations',scope='Original study paraphrases and practice')])
    (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    pic=f'![{title} · '+', '.join(labels)+f'](__GRID_BASE__/media/grid-kannada-{slug}.svg)'
    academic='## ದೃಶ್ಯ ಅಧ್ಯಯನ\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+b for h,b in sections)+'\n\n## ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರ\n\n### '+qa[0]+'\n\n'+qa[1]+'\n'
    revision='## ಮುಖ್ಯ ಅಂಶಗಳು\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections)+'\n\n'+pic+'\n\n## ಅಭ್ಯಾಸ\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n'
    recall='## ತ್ವರಿತ ಪುನರಾವರ್ತನೆ\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('।')[0].split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n'+pic+'\n\n## ಸ್ವಯಂ ಪರೀಕ್ಷೆ\n\n'+qa[0]+'\n'
    for tier,body in [('academic',academic),('revision',revision),('recall',recall)]: (folder/(tier+'.md')).write_text(body)
    nodes=[]
    for i,label in enumerate(labels):
        y=22+i*72
        nodes.append(f'<rect x="35" y="{y}" width="450" height="48" rx="10" fill="{["#dceaff","#d7eee8","#e6e0f9"][i]}" stroke="#42617e"/><text x="260" y="{y+31}" font-size="17" text-anchor="middle" fill="#172a43">{escape(label)}</text>')
        if i<2:nodes.append(f'<path d="M260 {y+48} v17 m-5 -5 l5 5 5 -5" stroke="#167a78" stroke-width="2" fill="none"/>')
    svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 224" role="img"><title>'+escape(title)+'</title><style>@font-face{font-family:GridKannada;src:url(data:font/woff2;base64,'+font+') format("woff2")}text{font-family:GridKannada,sans-serif}</style><rect width="520" height="224" rx="14" fill="#f4f8ff"/>'+''.join(nodes)+'</svg>\n'
    (ROOT/'public/media'/('grid-kannada-'+slug+'.svg')).write_text(svg)
