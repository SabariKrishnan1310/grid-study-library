#!/usr/bin/env python3
"""Render original, accessible, print-friendly GRID teaching diagrams."""
from pathlib import Path
from html import escape

OUT = Path(__file__).resolve().parents[2] / "public/media"
INK, BLUE, TEAL, GOLD = "#162238", "#2865a0", "#167a78", "#a85c16"
parts = []


def text(x, y, label, size=16, color=INK, anchor="start"):
    parts.append(f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" text-anchor="{anchor}">{escape(label)}</text>')


def line(x1, y1, x2, y2, color=BLUE, width=2, dash=""):
    parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}" stroke-dasharray="{dash}"/>')


def rect(x, y, w, h, fill="#dceaff", stroke=BLUE):
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')


def save(name, title):
    global parts
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" role="img" '
           'font-family="system-ui, sans-serif"><title>' + escape(title) + '</title>'
           '<rect width="640" height="320" rx="12" fill="#f4f8ff"/>'
           + ''.join(parts) + '</svg>\n')
    (OUT / ('grid-guide-' + name + '.svg')).write_text(svg)
    parts = []


text(28, 32, "Composite area · subtract the missing corner", 19)
parts.append('<path d="M55 72H335V156H223V296H55Z" fill="#dceaff" stroke="#2865a0" stroke-width="3"/>')
rect(223, 72, 112, 84, "#fff4df", GOLD)
text(279, 118, "4 × 3", 16, GOLD, "middle")
text(135, 195, "L-shape", 17, BLUE, "middle")
text(195, 59, "10 units", 15, INK, "middle")
text(45, 190, "8", 15, INK, "end")
text(365, 115, "Area = 10 × 8 − 4 × 3")
text(365, 143, "= 68 square units", 17, TEAL)
text(365, 191, "Trace only the outline")
text(365, 218, "Perimeter = 36 units", 17, TEAL)
save("perimeter-area", "L-shaped area is the enclosing rectangle minus the missing corner")

text(28, 32, "Velocity and time · slope and area", 19)
line(70, 260, 560, 260, INK)
line(70, 260, 70, 55, INK)
parts.append('<path d="M70 215L510 75V260H70Z" fill="#dceaff"/>')
line(70, 215, 510, 75, BLUE, 3)
line(510, 75, 510, 260, TEAL, 2, "5 4")
text(60, 220, "4", 15, INK, "end")
text(60, 80, "16", 15, INK, "end")
text(510, 282, "6 s", 15, INK, "middle")
text(80, 63, "Velocity (m/s)")
text(565, 282, "Time", 15)
text(210, 177, "Area = 60 m", 17, TEAL)
text(310, 99, "Slope = 2 m/s²", 16, BLUE)
save("motion", "Velocity rises from 4 to 16 metres per second in 6 seconds")

text(28, 32, "Net force · combine signed forces", 19)
rect(245, 108, 132, 85)
text(311, 157, "4 kg", 20, BLUE, "middle")
line(377, 140, 558, 140, TEAL, 5)
parts.append('<path d="M558 140l-15 -8v16z" fill="#167a78"/>')
line(245, 140, 145, 140, GOLD, 5)
parts.append('<path d="M145 140l15 -8v16z" fill="#a85c16"/>')
text(190, 122, "6 N", 17, GOLD, "middle")
text(468, 122, "14 N", 17, TEAL, "middle")
text(320, 248, "Net force = 14 − 6 = 8 N right", 18, INK, "middle")
text(320, 277, "Acceleration = 8 / 4 = 2 m/s²", 17, BLUE, "middle")
save("force", "Opposing forces of 14 and 6 newtons act on a four kilogram trolley")

text(28, 32, "Longitudinal sound wave · air particles", 19)
for i in range(4):
    for offset in [0, 5, 10, 15, 26, 43, 62, 78]:
        x = 54 + i * 135 + offset
        for y in [110, 130, 150, 170]:
            parts.append(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{BLUE}"/>')
line(59, 82, 194, 82, TEAL, 2)
line(59, 75, 59, 89, TEAL)
line(194, 75, 194, 89, TEAL)
text(126, 67, "Wavelength λ", 16, TEAL, "middle")
text(62, 204, "Compression", 15, BLUE)
text(103, 229, "Rarefaction", 15, GOLD)
text(320, 281, "Wave speed = frequency × wavelength", 17, INK, "middle")
save("sound", "Compressions repeat one wavelength apart with rarefactions between")

text(28, 32, "Separate sand, salt and water", 19)
for x, label, sub in [(25, "Mixture", "Sand + salt + water"), (230, "Filter", "Sand remains"), (435, "Evaporate", "Salt remains")]:
    rect(x, 103, 180, 88)
    text(x + 90, 136, label, 19, BLUE, "middle")
    text(x + 90, 164, sub, 13, INK, "middle")
for x in [205, 410]:
    line(x, 147, x + 25, 147, TEAL, 3)
    parts.append(f'<path d="M{x+25} 147l-8 -5v10z" fill="#167a78"/>')
text(320, 235, "Filtrate contains dissolved salt and water.", 17, TEAL, "middle")
text(320, 265, "Distil the filtrate if water must also be collected.", 15, INK, "middle")
save("mixtures", "Filtration removes sand and evaporation recovers salt")

text(28, 32, "Two fair coin tosses · equally likely outcomes", 19)
for x, y, label, selected in [(150, 86, "HH", False), (350, 86, "HT", True), (150, 174, "TH", True), (350, 174, "TT", False)]:
    rect(x, y, 135, 63, "#d5eee8" if selected else "#e7edf5", TEAL if selected else BLUE)
    text(x + 67, y + 39, label, 21, TEAL if selected else INK, "middle")
text(320, 280, "Exactly one head = 2 of 4 outcomes = 1/2", 17, TEAL, "middle")
save("probability", "Four equally likely coin outcomes with HT and TH highlighted")

text(28, 32, "Growing pattern · adjacent squares", 19)
for i in range(5):
    rect(65 + i * 72, 90, 72, 72, "#dceaff")
text(245, 191, "5 squares", 17, BLUE, "middle")
text(320, 236, "First square uses 4 sticks.", 17, INK, "middle")
text(320, 264, "Each new square adds 3 → 3n + 1 = 16", 18, TEAL, "middle")
save("sequences", "Five adjacent squares share edges and require sixteen matchsticks")

text(28, 32, "Reported speech · choose the sentence type", 19)
rect(185, 55, 270, 49)
text(320, 85, "Identify the original utterance", 16, BLUE, "middle")
for x, title, example in [(20, "Statement", "said that…"), (225, "Question", "asked if / why…"), (430, "Request", "asked + object + to…")]:
    line(320, 104, x + 95, 145, TEAL)
    rect(x, 145, 190, 90)
    text(x + 95, 177, title, 17, BLUE, "middle")
    text(x + 95, 208, example, 15, INK, "middle")
text(320, 280, "Check speaker, time and statement word order.", 17, TEAL, "middle")
save("english-grammar", "Reported speech uses different reporting patterns for statements, questions and requests")

text(28, 32, "Writing · plan before drafting", 19)
for i, (title, sub) in enumerate([("Audience", "Who reads?"), ("Purpose", "Why write?"), ("Evidence", "What details?"), ("Review", "Check format")]):
    x = 20 + i * 155
    rect(x, 105, 140, 90)
    text(x + 70, 140, title, 17, BLUE, "middle")
    text(x + 70, 170, sub, 14, INK, "middle")
    if i < 3:
        line(x + 140, 150, x + 155, 150, TEAL, 3)
text(320, 253, "Match the structure to the task and school guidelines.", 16, TEAL, "middle")
save("english-writing", "Writing preparation moves from audience and purpose to evidence and review")

text(28, 32, "Reading · support an inference", 19)
for x, title, sub in [(20, "Text detail", "Library visits rose"), (225, "Reasoning", "Compare 120 and 150"), (430, "Conclusion", "30 more visits")]:
    rect(x, 105, 190, 90)
    text(x + 95, 139, title, 17, BLUE, "middle")
    text(x + 95, 169, sub, 14, INK, "middle")
for x in [210, 415]:
    line(x, 150, x + 15, 150, TEAL, 3)
text(320, 252, "The figures alone do not establish the cause.", 17, TEAL, "middle")
save("english-reading", "Evidence and reasoning support a conclusion about a change in library visits")

text(28, 32, "Number sets · nested membership", 19)
for x, y, w, h, label, fill in [(35, 55, 570, 240, "Real", "#e8f1ff"), (70, 90, 390, 180, "Rational", "#d5e8fa"), (105, 125, 285, 120, "Integers", "#c2e1e2"), (140, 160, 160, 65, "Natural", "#a9d6d1")]:
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" stroke="{BLUE}"/>')
    text(x + 10, y + 21, label, 15)
text(495, 150, "√7", 18, GOLD, "middle")
text(222, 207, "1, 2, 3…", 16, TEAL, "middle")
text(318, 207, "−2, 0", 15)
text(407, 149, "1/2", 16)
save("number-systems", "Natural numbers sit inside integers, rationals and reals; square root of seven is irrational")

text(28, 32, "Polynomial factors · area model", 19)
for x, y, w, h, label, color in [(100, 90, 220, 110, "x²", "#dceaff"), (320, 90, 110, 110, "3x", "#d5eee8"), (100, 200, 220, 55, "2x", "#d5eee8"), (320, 200, 110, 55, "6", "#fff4df")]:
    rect(x, y, w, h, color)
    text(x + w / 2, y + h / 2 + 6, label, 19, BLUE, "middle")
text(210, 79, "x", 17, INK, "middle")
text(375, 79, "3", 17, INK, "middle")
text(85, 149, "x", 17, INK, "end")
text(85, 233, "2", 17, INK, "end")
text(457, 151, "(x + 2)", 17, TEAL)
text(457, 180, "× (x + 3)", 17, TEAL)
text(320, 294, "x² + 5x + 6", 18, INK, "middle")
save("polynomials", "A rectangle partitions the product of x plus two and x plus three into four terms")

text(28, 32, "Triangle · equal sides and base angles", 19)
parts.append('<path d="M100 260L300 65L500 260Z" fill="#dceaff" stroke="#2865a0" stroke-width="3"/>')
line(300, 65, 300, 260, TEAL, 2, "5 4")
for x, y, label in [(300, 55, "A"), (86, 281, "B"), (509, 281, "C")]:
    text(x, y, label, 18, BLUE, "middle")
text(175, 153, "AB", 17, TEAL)
text(400, 153, "AC", 17, TEAL)
text(200, 243, "β", 19, GOLD)
text(390, 243, "β", 19, GOLD)
text(300, 289, "AB = AC implies ∠B = ∠C", 17, INK, "middle")
save("triangles", "An isosceles triangle has equal sides AB and AC and equal base angles")

text(28, 32, "Parallelogram · diagonals bisect each other", 19)
parts.append('<path d="M125 255L190 75H515L450 255Z" fill="#dceaff" stroke="#2865a0" stroke-width="3"/>')
line(125, 255, 515, 75, TEAL, 2, "6 4")
line(190, 75, 450, 255, GOLD, 2, "6 4")
parts.append('<circle cx="320" cy="165" r="4" fill="#162238"/>')
for x, y, label in [(113, 277, "A"), (177, 65, "B"), (527, 68, "C"), (460, 277, "D"), (330, 163, "O")]:
    text(x, y, label, 17, INK, "middle")
text(320, 301, "AO = OC and BO = OD", 17, TEAL, "middle")
save("quadrilaterals", "The diagonals of a parallelogram intersect at their common midpoint")

text(28, 32, "Coordinates · move x first, then y", 19)
for i in range(-4, 5):
    x = 320 + i * 31
    y = 175 - i * 25
    line(x, 60, x, 290, "#c1d2e7", 1)
    line(175, y, 465, y, "#c1d2e7", 1)
line(175, 175, 465, 175, INK)
line(320, 60, 320, 290, INK)
line(320, 175, 227, 175, TEAL, 3, "5 4")
line(227, 175, 227, 125, TEAL, 3, "5 4")
parts.append('<circle cx="227" cy="125" r="5" fill="#2865a0"/>')
text(217, 115, "(−3, 2)", 17, BLUE, "end")
text(485, 178, "x", 16)
text(325, 58, "y", 16)
text(45, 185, "Origin → left 3", 15, TEAL)
text(45, 210, "then up 2", 15, TEAL)
save("coordinates", "Move three units left and two units up to plot negative three, two")

text(28, 32, "Chemical equation · conserve each element", 19)
for x, label, sub in [(25, "2H₂", "4 hydrogen atoms"), (225, "O₂", "2 oxygen atoms"), (425, "2H₂O", "4 H and 2 O atoms")]:
    rect(x, 105, 180, 85)
    text(x + 90, 140, label, 23, BLUE, "middle")
    text(x + 90, 168, sub, 14, INK, "middle")
text(215, 153, "+", 19, TEAL, "middle")
text(415, 153, "→", 19, TEAL, "middle")
text(320, 249, "Both sides contain four H atoms and two O atoms.", 17, TEAL, "middle")
save("atoms-molecules", "Two hydrogen molecules and one oxygen molecule form two water molecules")

text(28, 32, "Atomic number and mass number", 19)
text(95, 130, "23", 30, BLUE, "middle")
text(95, 173, "11", 30, TEAL, "middle")
text(145, 160, "Na", 42, INK)
text(230, 111, "Mass number = protons + neutrons", 17, BLUE)
text(230, 153, "Atomic number = protons", 17, TEAL)
text(230, 202, "Neutral sodium · 11 p, 12 n, 11 e", 17, INK)
text(320, 270, "Na⁺ has 10 electrons and 11 protons.", 18, TEAL, "middle")
save("structure-atom", "Sodium notation identifies mass number 23 and atomic number 11")

text(28, 32, "Plant cell · structure and function", 19)
parts.append('<rect x="48" y="68" width="285" height="220" rx="24" fill="#d5eee8" stroke="#167a78" stroke-width="5"/>')
parts.append('<rect x="58" y="78" width="265" height="200" rx="20" fill="none" stroke="#2865a0" stroke-width="2"/>')
parts.append('<rect x="147" y="100" width="151" height="143" rx="25" fill="#dceaff" stroke="#2865a0" stroke-width="2"/>')
parts.append('<circle cx="101" cy="150" r="24" fill="#c0b6e4" stroke="#65549b" stroke-width="2"/>')
for x,y in [(95,102),(95,218),(127,252)]:
    parts.append(f'<ellipse cx="{x}" cy="{y}" rx="19" ry="8" fill="#83bb93" stroke="#167a78"/>')
for x,y,label,ty in [(333,85,"Cell wall",80),(298,146,"Central vacuole",130),(125,150,"Nucleus",180),(114,218,"Chloroplast",231)]:
    line(x,y,365,ty,BLUE,1.5)
    text(375,ty+5,label,16)
save("fundamental-cell", "A plant cell with a cell wall, nucleus, vacuole and chloroplasts")

text(28, 32, "Plant transport · two conducting tissues", 19)
rect(80, 65, 220, 230, "#e8f1ff")
rect(115, 85, 57, 185, "#c4d9f6")
rect(205, 85, 57, 185, "#c9e7de", TEAL)
line(143, 245, 143, 105, BLUE, 4)
parts.append('<path d="M143 95l-8 15h16z" fill="#2865a0"/>')
line(233, 112, 233, 245, TEAL, 4)
parts.append('<path d="M233 255l-8 -15h16z" fill="#167a78"/>')
text(340, 123, "Xylem · water and minerals", 17, BLUE)
text(340, 158, "Mainly from roots upward", 15)
text(340, 210, "Phloem · sugars", 17, TEAL)
text(340, 245, "From source to sink", 15)
save("tissues", "Xylem carries water from roots and phloem moves sugars from sources to sinks")

text(28, 32, "Flowering plants · from pollen to seed", 19)
for x,title,sub in [(20,"Pollination","Pollen on stigma"),(225,"Fertilisation","Gametes fuse"),(430,"Development","Ovule → seed")]:
    rect(x, 105, 190, 90)
    text(x+95, 140, title, 17, BLUE, "middle")
    text(x+95, 168, sub, 14, INK, "middle")
for x in [210,415]:
    line(x,150,x+15,150,TEAL,3)
text(320, 255, "The ovary generally develops into the fruit.", 17, TEAL, "middle")
save("reproduction", "Pollination is followed by fertilisation and seed development")

text(28, 32, "Plant groups · compare vascular tissue and seeds", 19)
for x,title,sub in [(15,"Bryophytes","No vascular tissue"),(170,"Pteridophytes","Vascular · spores"),(325,"Gymnosperms","Exposed seeds"),(480,"Angiosperms","Seeds in fruits")]:
    rect(x, 105, 145, 95)
    text(x+72, 141, title, 14, BLUE, "middle")
    text(x+72, 172, sub, 13, INK, "middle")
text(320, 255, "Compare traits. These groups are not a direct ancestor sequence.", 15, TEAL, "middle")
save("classification", "Plant groups compared by vascular tissue and seed characteristics")

text(28, 32, "Python · trace the mark classifier", 19)
for x,y,title,sub in [(25,100,"Read mark","Convert to int"),(230,65,"Check range","0 to 100"),(435,65,"Invalid","Outside range"),(230,175,"Check score","80 / 40 thresholds"),(435,175,"Result","Print category")]:
    rect(x,y,180,70)
    text(x+90,y+29,title,17,BLUE,"middle")
    text(x+90,y+52,sub,13,INK,"middle")
line(205,135,230,100,TEAL,3)
line(410,100,435,100,TEAL,3)
line(320,135,320,175,TEAL,3)
line(410,210,435,210,TEAL,3)
text(320,285,"Check validity first, then choose a category.",17,TEAL,"middle")
save("python-flow", "Read a mark, check validity and choose the first matching category")
