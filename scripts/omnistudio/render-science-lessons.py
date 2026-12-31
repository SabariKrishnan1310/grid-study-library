#!/usr/bin/env python3
"""Render original GRID science teaching diagrams from the reviewed lesson inventory."""
from pathlib import Path
from html import escape
import json, math
ROOT=Path(__file__).resolve().parents[2]
ROWS=json.loads((ROOT/'scripts/content/science-lessons.json').read_text())
OUT=ROOT/'public/media'
parts=[]
ink='#172a43'; blue='#2865a0'; teal='#167a78'; pale='#dceaff'
def txt(x,y,s,size=16,anchor='start',color=ink):
    parts.append(f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="{color}">{escape(str(s))}</text>')
def rect(x,y,w,h,fill=pale,stroke=blue,rx=8):
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
def circle(x,y,r,fill=pale,stroke=blue):
    parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
def line(x,y,a,b,color=teal,width=3,arrow=False):
    parts.append(f'<line x1="{x}" y1="{y}" x2="{a}" y2="{b}" stroke="{color}" stroke-width="{width}"'+(' marker-end="url(#arrow)"' if arrow else '')+'/>')
def path(d,color=blue,width=3):
    parts.append(f'<path d="{d}" stroke="{color}" stroke-width="{width}" fill="none"/>')
def flow(labels):
    for i,label in enumerate(labels):
        y=60+i*85
        rect(105,y,430,54, ['#dceaff','#d7eee8','#e6e0f9'][i])
        txt(320,y+34,label,19,'middle')
        if i<2: line(320,y+54,320,y+83,arrow=True)
for slug,title,subject,source,labels,sections,qa in ROWS:
    parts=[]; txt(22,30,title,18 if len(title)>42 else 20)
    if slug=='motion':
        line(85,285,565,285,arrow=True); line(85,285,85,55,arrow=True)
        txt(570,291,'t (s)',15); txt(38,60,'v (m/s)',15)
        for t in range(4):
            x=85+t*130; y=285-t*65
            line(x,285,x,y,'#b5c7dc',1); txt(x,306,t,15,'middle')
        parts.append('<path d="M85 285 L475 90 L475 285 Z" fill="#b8dfd7" opacity=".8"/>')
        line(85,285,475,90,blue,4)
        for v in [2,4,6]: txt(72,290-v*32.5,v,14,'end')
        txt(333,240,'Area = 9 m',18,'middle'); txt(420,75,'Slope = 2 m/s²',16,'middle')
    elif slug=='force':
        rect(235,125,170,90); txt(320,176,'4 kg',23,'middle')
        line(235,170,125,170,blue,4,True); txt(124,150,'6 N',18,'middle')
        line(405,170,575,170,teal,4,True); txt(500,150,'18 N',18,'middle')
        line(235,255,465,255,teal,4,True); txt(350,285,'Net force = 12 N',18,'middle')
    elif slug=='sound':
        for x in range(55,595,5):
            density=math.cos((x-55)*2*math.pi/160)
            if density>-.2 or x%15==0: line(x,95,x,190,blue,2)
        line(60,225,585,225,teal,3,True); txt(320,250,'Direction of wave travel',16,'middle')
        line(105,70,265,70,teal,2); txt(185,62,'One wavelength λ',15,'middle')
        txt(100,210,'Compression',14); txt(295,210,'Rarefaction',14)
    elif slug=='atom':
        for r in [45,82,119]: circle(205,180,r,'none',blue)
        circle(205,180,23,'#f5d6b8',blue); txt(205,185,'p, n',13,'middle')
        for x,y in [(160,180),(250,180),(123,180),(205,98),(287,180),(205,61),(324,180),(205,299)]: circle(x,y,6,teal,teal)
        txt(380,112,'Nucleus',17); line(230,165,370,110)
        txt(380,170,'Electron shells',17); line(295,205,370,170)
        txt(380,230,'Schematic model',15)
    elif slug=='cell':
        rect(38,65,300,240,'#d7eee8',blue,36); rect(48,75,280,220,'#eff6ff',teal,30)
        circle(118,144,31,'#cfc3ef',blue); rect(166,114,132,139,'#dceaff',blue,22)
        for x,y in [(95,245),(145,215),(287,96)]:
            parts.append(f'<ellipse cx="{x}" cy="{y}" rx="17" ry="8" fill="#f5d6b8" stroke="{blue}"/>')
        for y,lab,ax,ay in [(89,'Cell wall',50,66),(126,'Membrane',325,82),(164,'Nucleus',139,145),(204,'Vacuole',297,200),(248,'Mitochondrion',145,215)]:
            line(ax,ay,380,y,teal,1.6); txt(388,y+5,lab,16)
        txt(185,327,'Plant cell · schematic',15,'middle')
    elif slug=='atoms-molecules':
        circle(245,170,33,'#dceaff'); txt(245,177,'O',21,'middle')
        for x,y in [(188,215),(302,215)]:
            line(245,170,x,y,blue,4); circle(x,y,22,'#d7eee8'); txt(x,y+6,'H',17,'middle')
        txt(245,270,'Water · H₂O',19,'middle')
        txt(385,120,'2 hydrogen atoms',16); txt(385,155,'1 oxygen atom',16); txt(385,205,'Formula counts',16); txt(385,228,'atoms per molecule',16)
    elif slug=='work-energy':
        path('M65 275 L390 105 L390 275 Z',blue,3)
        rect(233,144,60,38,'#d7eee8'); line(260,148,325,112,teal,4,True)
        line(390,275,390,105,blue,2); txt(405,190,'Height h',17)
        txt(92,294,'Longer path',16); txt(280,90,'Effort along slope',16,'middle')
        txt(500,145,'Ideal work',17,'middle'); txt(500,175,'= mgh',21,'middle')
    elif slug=='classification':
        for i,lab in enumerate(['Algae','Bryophytes','Pteridophytes','Gymnosperms','Angiosperms']):
            x=22+i*123; rect(x,115,115,80,['#dceaff','#d7eee8','#e6e0f9','#f5e7d1','#dceaff'][i]); txt(x+57,160,lab,13,'middle')
        txt(320,245,'Compare vascular tissue, seeds and flowers.',17,'middle')
        txt(320,270,'Groups shown for comparison, not an evolutionary ladder.',14,'middle')
    elif slug=='mixtures':
        for i,(a,b) in enumerate([('Sand + salt','Add water'),('Filter','Sand retained'),('Filtrate','Recover salt')]):
            x=18+210*i; rect(x,110,185,96,'#dceaff' if i!=1 else '#d7eee8'); txt(x+92,148,a,17,'middle'); txt(x+92,177,b,15,'middle')
            if i<2: line(x+185,158,x+207,158,teal,3,True)
        txt(320,260,'Salt dissolves; sand remains insoluble.',17,'middle')
    else: flow(labels)
    svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 350" role="img" font-family="Arial,sans-serif"><title>'+escape(title)+'</title><desc>'+escape(' · '.join(labels))+'</desc><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#167a78"/></marker></defs><rect width="640" height="350" rx="15" fill="#f4f8ff"/>'+''.join(parts)+'</svg>\n'
    (OUT/('grid-science-'+slug+'.svg')).write_text(svg)
