#!/usr/bin/env python3
"""Render original diagrams and a Python trace table for AI lessons."""
from pathlib import Path
from html import escape
import json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/ai-lessons.json').read_text())
for slug,title,source,labels,sections,qa in rows:
    parts=[]
    def txt(x,y,s,size=17,anchor='middle'):
        parts.append(f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="#172a43">{escape(str(s))}</text>')
    def box(x,y,w,h,fill):
        parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}" stroke="#2865a0" stroke-width="2"/>')
    txt(22,30,title,18,'start')
    if slug=='python':
        for col,label in enumerate(['Iteration','Value','Total']):
            box(65+col*170,65,160,45,'#dceaff');txt(145+col*170,94,label)
        for row,values in enumerate([(1,3,3),(2,6,9),(3,9,18)]):
            for col,val in enumerate(values):
                box(65+col*170,118+row*53,160,45,'#d7eee8');txt(145+col*170,147+row*53,val)
        txt(320,312,'Trace · add each value to the running total',16)
    elif slug=='math':
        for i,n in enumerate([1,2,4,5]):
            box(60+i*132,95,120,80,'#dceaff');txt(120+i*132,143,n,24)
        txt(320,225,'Mean = 12 / 4 = 3',22);txt(320,264,'Median = (2 + 4) / 2 = 3',19)
    else:
        for i,label in enumerate(labels):
            y=60+i*85;box(85,y,470,55,['#dceaff','#d7eee8','#e6e0f9'][i]);txt(320,y+34,label,19)
            if i<2: parts.append(f'<path d="M320 {y+55} v26 l-5 -5 m5 5 l5 -5" fill="none" stroke="#167a78" stroke-width="3"/>')
    svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 350" role="img" font-family="Arial,sans-serif"><title>'+escape(title)+'</title><desc>'+escape(' · '.join(labels))+'</desc><rect width="640" height="350" rx="15" fill="#f4f8ff"/>'+''.join(parts)+'</svg>\n'
    (ROOT/'public/media'/('grid-ai-'+slug+'.svg')).write_text(svg)
