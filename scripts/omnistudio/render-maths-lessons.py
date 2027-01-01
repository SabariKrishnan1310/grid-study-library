#!/usr/bin/env python3
"""Render original mathematical models for the GRID mathematics editions."""
from pathlib import Path
from html import escape
import json,math
ROOT=Path(__file__).resolve().parents[2]
ROWS=json.loads((ROOT/'scripts/content/maths-lessons.json').read_text())
parts=[]
ink='#172a43'; blue='#2865a0'; teal='#167a78'; pale='#dceaff'
def txt(x,y,s,size=16,anchor='start'):
    parts.append(f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="{ink}">{escape(str(s))}</text>')
def line(x,y,a,b,color=blue,width=2,dash=''):
    parts.append(f'<line x1="{x}" y1="{y}" x2="{a}" y2="{b}" stroke="{color}" stroke-width="{width}" stroke-dasharray="{dash}"/>')
def circ(x,y,r,fill='none',color=blue):
    parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{color}" stroke-width="2"/>')
def box(x,y,w,h,fill=pale):
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="7" fill="{fill}" stroke="{blue}" stroke-width="2"/>')
def poly(points,fill='none'):
    parts.append('<polygon points="'+' '.join(f'{x},{y}' for x,y in points)+f'" fill="{fill}" stroke="{blue}" stroke-width="2"/>')
def axes():
    for i in range(-4,5):
        x=235+32*i; y=185-32*i
        line(x,48,x,320,'#c3d3e5',1);line(85,y,385,y,'#c3d3e5',1)
    line(85,185,395,185,ink,2);line(235,325,235,43,ink,2)
    txt(400,190,'x');txt(242,45,'y');txt(220,203,'0',13)
for slug,title,source,kind,labels,sections,qa in ROWS:
    parts=[];txt(20,30,title,18 if len(title)>42 else 20)
    if kind=='number-line':
        line(35,185,605,185,ink,2)
        for n in range(-3,5):
            x=95+(n+3)*65;line(x,178,x,192);txt(x,216,n,16,'middle')
        x=95+4.41421356*65;circ(x,185,6,teal,teal);txt(x,145,'√2',22,'middle')
        txt(320,275,'√2 lies between 1 and 2.',17,'middle')
    elif kind=='coordinate':
        axes();circ(139,121,5,teal,teal);line(139,121,139,185,teal,2,'4 4');line(139,121,235,121,teal,2,'4 4')
        txt(115,110,'(−3, 2)',16);txt(422,125,'x first: left 3',17);txt(422,155,'y next: up 2',17)
    elif kind=='linear':
        axes();line(235,57,363,185,teal,4)
        for x,y,label in [(235,57,'(0, 4)'),(299,121,'(2, 2)'),(363,185,'(4, 0)')]:
            circ(x,y,5,teal,teal);txt(x+9,y-8,label,14)
        txt(425,110,'x + y = 4',20)
    elif kind=='circle':
        circ(225,180,110,pale);line(115,180,335,180);line(225,180,225,70,teal,3)
        line(124,136,326,136,blue,3);line(225,180,225,136,teal,3)
        circ(225,180,4,ink,ink);txt(233,195,'O');txt(225,125,'M');txt(117,128,'A');txt(327,128,'B')
        txt(390,120,'OM ⟂ AB',18);txt(390,152,'AM = MB',18);txt(390,184,'r² = OM² + AM²',16)
    elif kind=='triangle':
        poly([(95,275),(365,275),(210,70)],pale)
        for x,y,s in [(85,295,'A'),(370,295,'B'),(204,61,'C')]:txt(x,y,s,18)
        txt(420,125,'SAS',22);txt(420,156,'Two sides and',16);txt(420,179,'included angle',16)
        line(95,275,210,70,teal,4);line(95,275,365,275,teal,4)
        parts.append('<path d="M130 275 A35 35 0 0 0 112 244" fill="none" stroke="#167a78" stroke-width="3"/>')
    elif kind=='quadrilateral':
        poly([(105,265),(350,265),(425,95),(180,95)],pale)
        line(105,265,425,95,teal,3);line(350,265,180,95,teal,3)
        circ(265,180,5,teal,teal);txt(440,180,'Diagonals bisect',17)
        txt(265,310,'Parallelogram',17,'middle')
    elif kind=='rectangle':
        box(65,92,310,165);line(65,92,375,92,teal,4)
        txt(220,78,'length l',17,'middle');txt(386,177,'width w',17)
        txt(220,171,'Area = l × w',19,'middle');txt(220,292,'Perimeter = 2(l + w)',18,'middle')
    elif kind=='solid':
        parts.append('<ellipse cx="230" cy="95" rx="95" ry="25" fill="#dceaff" stroke="#2865a0" stroke-width="2"/><path d="M135 95 V250 A95 25 0 0 0 325 250 V95" fill="#dceaff" fill-opacity=".55" stroke="#2865a0" stroke-width="2"/>')
        line(230,95,325,95,teal,3);txt(274,84,'r');line(344,95,344,250,teal,3);txt(351,180,'h')
        txt(400,130,'Cylinder',20);txt(400,165,'V = πr²h',18);txt(400,195,'CSA = 2πrh',18)
    elif kind=='data':
        for i,(n,v) in enumerate([(2,1),(3,2),(8,1)]):
            x=115+i*130;h=v*80;box(x,270-h,78,h,'#d7eee8');txt(x+39,293,n,17,'middle');txt(x+39,258-h,v,16,'middle')
        line(80,270,510,270,ink,2);txt(320,325,'Value · frequency of 2, 3, 3, 8',16,'middle')
    elif kind=='probability':
        box(55,105,330,90);box(385,105,220,90,'#d7eee8')
        txt(220,143,'3 red',20,'middle');txt(220,173,'P = 3/5',17,'middle')
        txt(495,143,'2 blue',20,'middle');txt(495,173,'P = 2/5',17,'middle')
        txt(320,250,'Five equally likely counters',17,'middle')
    else:
        for i,label in enumerate(labels):
            y=59+i*85;box(85,y,470,53,['#dceaff','#d7eee8','#e6e0f9'][i]);txt(320,y+33,label,18,'middle')
            if i<2:line(320,y+53,320,y+85,teal,3)
    svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 350" role="img" font-family="Arial,sans-serif"><title>'+escape(title)+'</title><desc>'+escape(' · '.join(labels))+'</desc><rect width="640" height="350" rx="15" fill="#f4f8ff"/>'+''.join(parts)+'</svg>\n'
    (ROOT/'public/media'/('grid-maths-'+slug+'.svg')).write_text(svg)
