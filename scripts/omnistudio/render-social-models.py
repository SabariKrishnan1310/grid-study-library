#!/usr/bin/env python3
"""Render reviewed, original social-science teaching models."""
from pathlib import Path
from html import escape

OUT = Path(__file__).resolve().parents[2] / "public/media"
parts = []
def text(x, y, value, size=16, color="#162238", anchor="start"):
    parts.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" text-anchor="{anchor}">{escape(value)}</text>')
def box(x, y, w, h, title, sub=""):
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="9" fill="#dceaff" stroke="#2865a0" stroke-width="2"/>')
    text(x+w/2, y+30, title, 16, "#2865a0", "middle")
    if sub:
        text(x+w/2, y+52, sub, 12, "#162238", "middle")
def line(x1,y1,x2,y2):
    parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#167a78" stroke-width="3"/>')
def save(slug, title, desc):
    global parts
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" role="img" font-family="system-ui,sans-serif">'
           f'<title>{escape(title)}</title><desc>{escape(desc)}</desc>'
           '<rect width="640" height="320" rx="12" fill="#f4f8ff"/>' + "".join(parts) + '</svg>\n')
    (OUT / ("grid-social-" + slug + ".svg")).write_text(svg)
    parts = []

text(24,32,"State formation · factors to compare",19)
for x, title, sub in [(15,"Agriculture","Food and surplus"),(170,"Settlements","Territorial ties"),(325,"Exchange","Routes and crafts"),(480,"Administration","Revenue and rule")]:
    box(x,105,145,80,title,sub)
for x in [160,315,470]:
    line(x,145,x+10,145)
text(320,238,"These processes interact and vary across regions.",16,"#167a78","middle")
save("history-state","Factors in state formation","Agriculture, settlement, exchange and administration interacted in the growth of territorial states.")

text(24,32,"Plate boundaries · relative movement",19)
for x,title,sub,arrows in [(15,"Convergent","Toward each other","→  ←"),(220,"Divergent","Move apart","←  →"),(425,"Transform","Slide past","↑  ↓")]:
    box(x,83,195,115,title,sub)
    text(x+97,177,arrows,25,"#167a78","middle")
text(320,254,"Boundary type helps explain landforms and earthquakes.",16,"#167a78","middle")
save("surface","Plate boundary movement","Convergent plates approach, divergent plates separate, and transform plates slide past.")

text(24,32,"Atmosphere · layers in ascending order",19)
for i,(name,detail) in enumerate([("Troposphere","Most weather"),("Stratosphere","Ozone layer"),("Mesosphere","Many meteoroids ablate"),("Thermosphere","High-energy radiation"),("Exosphere","Transition to space")]):
    y=52+i*49
    parts.append(f'<rect x="30" y="{y}" width="580" height="43" rx="5" fill="{["#d5eee8","#dceaff","#c9dcf8","#b8d0f0","#a9c4e8"][i]}"/>')
    text(45,y+27,name,16,"#2865a0")
    text(265,y+27,detail,15)
save("climate","Atmospheric layers","From the surface upward the layers are troposphere, stratosphere, mesosphere, thermosphere and exosphere; heights vary.")

text(24,32,"Life on Earth · two scales of study",19)
box(35,78,250,110,"Biome","Broad climate and life")
box(355,78,250,110,"Ecosystem","Organisms and environment")
line(285,133,355,133)
text(320,246,"A biome can contain many different ecosystems.",16,"#167a78","middle")
save("life","Biome and ecosystem","A biome is a broad region; an ecosystem describes interactions in a particular setting.")

text(24,32,"Democracy · institutions and oversight",19)
box(205,55,230,75,"Citizens","Participation and rights")
for x,title,sub in [(15,"Legislature","Makes laws"),(220,"Executive","Implements laws"),(425,"Judiciary","Interprets laws")]:
    line(320,130,x+97,170)
    box(x,170,195,75,title,sub)
text(320,290,"Checks, rights and scrutiny constrain public power.",16,"#167a78","middle")
save("democracy","Democratic institutions","Citizens participate in a system with legislative, executive and judicial functions and checks on power.")

text(24,32,"First-past-the-post · a constituency example",19)
for i,(name,n) in enumerate([("A",40),("B",35),("C",25)]):
    y=75+i*62
    text(35,y+23,name,18)
    parts.append(f'<rect x="75" y="{y}" width="{n*10}" height="33" rx="4" fill="{["#167a78","#2865a0","#769ac9"][i]}"/>')
    text(85+n*10,y+23,str(n),16)
text(320,285,"A wins with 40 of 100 votes, a plurality.",16,"#167a78","middle")
save("elections","First-past-the-post example","Candidate A receives 40 votes, B 35 and C 25; A has the largest total.")

text(24,32,"Early human societies · broad changes",19)
for x,title,sub in [(15,"Foraging","Hunt and gather"),(170,"Food production","Farm and herd"),(325,"Settlements","Store and craft"),(480,"Urban life","Trade and organise")]:
    box(x,100,145,85,title,sub)
for x in [160,315,470]:
    line(x,142,x+10,142)
text(320,245,"Timing and pathways differ across regions.",16,"#167a78","middle")
save("early","Broad changes in early societies","Foraging, food production, settlement and urban life are broad developments whose timing varied across regions.")
