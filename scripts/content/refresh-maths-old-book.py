#!/usr/bin/env python3
"""Publish five reviewed older-book mathematics families and original plots."""
from pathlib import Path
import hashlib
import html
import json

ROOT = Path(__file__).resolve().parents[2]
SLUGS = ("number-systems", "polynomials", "triangles", "quadrilaterals", "surface-area-volume")
EVIDENCE = {
    "number-systems": "Compared NCERT Class IX reprint 2025–26 §§1.2–1.5 and school worksheet 183. Added irrationality proof, decimal conversion and rationalisation.",
    "polynomials": "Compared NCERT §§2.2–2.5 and school worksheet 225. Added factorisation, remainders, cubic identities and a symmetric-identity calculation.",
    "triangles": "Compared NCERT §§7.2–7.5 and school worksheet 203. Added correspondence, SAS proof for an isosceles triangle and strict triangle inequalities.",
    "quadrilaterals": "Compared NCERT §§8.1–8.2 and school worksheet 128. Added diagonal bisection proof and converse, midpoint quadrilaterals and angle reasoning.",
    "surface-area-volume": "Compared NCERT §§11.1–11.4 and school worksheet 024. Added cone-sector, composite solid and scaling calculations.",
}
INK="#192b42"
BLUE="#2865a0"
TEAL="#087d79"


def text(x,y,s,size=16,color=INK,anchor="start"):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" text-anchor="{anchor}">{html.escape(str(s))}</text>'


def line(a,b,color=BLUE,width=2,dash=""):
    return f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="{color}" stroke-width="{width}" stroke-dasharray="{dash}"/>'


def dot(p):
    return f'<circle cx="{p[0]}" cy="{p[1]}" r="5" fill="{TEAL}" stroke="white" stroke-width="1.5"/>'


def polygon(points):
    pts=" ".join(f"{x},{y}" for x,y in points)
    return f'<polygon points="{pts}" fill="#dceaff" stroke="{BLUE}" stroke-width="2"/>'


def figure(slug):
    p=[]
    if slug=="number-systems":
        x=lambda v: 90+v*105
        p += [line((50,195),(580,195),INK)]
        for n in range(5):
            p += [line((x(n),188),(x(n),202)),text(x(n),226,n,15,anchor="middle")]
        for n,lab in [(3**.5,"√3"),(2**.5,"√2")]:
            p += [dot((x(n),195)),text(x(n),165 if lab=="√2" else 135,lab,18,TEAL,"middle")]
        p += [text(320,285,"1 < √2 < √3 < 2",19,anchor="middle")]
    elif slug=="polynomials":
        x=lambda n: 85+n*65
        y=lambda n: 205-n*55
        p += [line((55,205),(350,205),INK),line((85,300),(85,76),INK)]
        for n in range(1,5):
            p += [text(x(n),230,n,14,anchor="middle")]
        # Exact quadratic Bezier for y=x²-5x+6 over x=1..4.
        p += [f'<path d="M {x(1)} {y(2)} Q {x(2.5)} {y(-2.5)} {x(4)} {y(2)}" fill="none" stroke="{TEAL}" stroke-width="3"/>']
        for n in (2,3):
            p += [dot((x(n),205))]
        p += [text(370,105,"p(x) = x² − 5x + 6",17,TEAL),text(370,132,"Zeros at 2 and 3",15)]
    elif slug=="triangles":
        A,B,C=(75,260),(270,260),(140,100)
        D,E,F=(355,260),(550,260),(420,100)
        for pts in [(A,B,C),(D,E,F)]:
            p += [polygon(pts)]
        for pt,lab,dx,dy in [(A,"A",-14,19),(B,"B",4,19),(C,"C",-10,-10),(D,"D",-14,19),(E,"E",4,19),(F,"F",-10,-10)]:
            p += [text(pt[0]+dx,pt[1]+dy,lab,17)]
        for a,b,c in [(A,B,C),(D,E,F)]:
            p += [line(a,b,TEAL,4),line(a,c,TEAL,4),
                  f'<path d="M {a[0]+29} {a[1]} Q {a[0]+30} {a[1]-16} {a[0]+11} {a[1]-28}" stroke="{TEAL}" stroke-width="2" fill="none"/>']
        p += [text(320,320,"AB = DE, AC = DF, ∠A = ∠D  →  SAS",17,anchor="middle")]
    elif slug=="quadrilaterals":
        A,B,C,D=(120,105),(390,105),(470,265),(200,265)
        O=(295,185)
        p += [polygon((A,B,C,D)),line(A,C,TEAL,3),line(B,D,TEAL,3),dot(O)]
        for pt,lab,dx,dy in [(A,"A",-15,-9),(B,"B",5,-9),(C,"C",5,15),(D,"D",-16,16),(O,"O",8,-8)]:
            p += [text(pt[0]+dx,pt[1]+dy,lab,17)]
        p += [text(320,320,"AO = OC and BO = OD",18,TEAL,"middle")]
    elif slug=="surface-area-volume":
        p += [f'<path d="M 220 85 L 120 270 Q 220 313 320 270 Z" fill="#dceaff" stroke="{BLUE}" stroke-width="2"/>',
              f'<ellipse cx="220" cy="270" rx="100" ry="22" fill="none" stroke="{BLUE}" stroke-width="2"/>',
              line((220,85),(220,270),TEAL,2,"5 4"),line((220,270),(320,270),TEAL,2),
              text(228,180,"h",18,TEAL),text(267,260,"r",18,TEAL),text(160,160,"l",18,TEAL),
              text(370,135,"l² = r² + h²",19),text(370,175,"Curved area = πrl",17),
              text(370,208,"Volume = πr²h/3",17)]
    title={"number-systems":"Irrational numbers on a line","polynomials":"Zeros of a quadratic",
           "triangles":"SAS correspondence","quadrilaterals":"Parallelogram diagonals",
           "surface-area-volume":"Right circular cone"}[slug]
    svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 370" role="img" font-family="Arial,sans-serif"><title>'+html.escape(title)+'</title><rect width="640" height="370" rx="14" fill="#f5f9ff"/>'+text(20,29,title,20)+"".join(p)+"</svg>\n"
    out=ROOT/"public/media/maths-old-reviewed"
    out.mkdir(parents=True,exist_ok=True)
    (out/f"{slug}.svg").write_text(svg)


def main():
    rows={r[0]:r for r in json.loads((ROOT/"scripts/content/maths-lessons.json").read_text())}
    checks=json.loads((ROOT/"scripts/content/diagnostic-checks.json").read_text())
    ledger=[]
    for slug in SLUGS:
        _,title,source,kind,labels,sections,qa=rows[slug]
        figure(slug)
        ident=f"grade-9-maths-{slug}-reviewed"
        folder=ROOT/"content/editions"/ident
        manifest=dict(id=ident,title=title,subject="Mathematics",grade=9,board="CBSE",chapter=0,sources=[
            dict(reference=f"Entrar Mathematics assignment {source}",scope="School worksheet"),
            dict(reference="NCERT Mathematics Textbook for Class IX, reprint 2025–26 (mirror: https://ncert-class-9.github.io/Pdf/pdfs/Maths/Maths.pdf)",scope="Chapter comparison"),
            dict(reference="https://ncert.nic.in/pdf/BookletClass9.pdf",scope="NCERT Class IX content scope"),
            dict(reference="GRID original worked examples and mathematical plots",scope="Teaching explanations and figures")])
        (folder/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
        pic=f"![{title} mathematical figure](__GRID_BASE__/media/maths-old-reviewed/{slug}.svg)"
        academic="## Visual model\n\n"+pic+"\n\n"+"\n\n".join("## "+h+"\n\n"+b for h,b in sections)+"\n\n## Check and explain\n\n### "+qa[0]+"\n\n"+qa[1]+"\n"
        revision="## Revision guide\n\n"+"\n\n".join("- **"+h+"** — "+b for h,b in sections if h!="Worked example")+"\n\n"+pic+"\n\n## Worked check\n\n**"+qa[0]+"**\n\n"+qa[1]+"\n"
        recall="## Recall checklist\n\n"+"\n\n".join("- **"+h+"** — "+b.split(". ")[0].rstrip(".")+"." for h,b in sections)+"\n\n"+pic+"\n\n## Test yourself\n\n"+qa[0]+"\n"
        academic+="\n"+(ROOT/f"scripts/content/{slug}-supplement.md").read_text()
        question,explanation=checks[slug]
        academic+="\n## Diagnose a misconception\n\n"+question+"\n\n**Reasoning:** "+explanation+"\n"
        revision+="\n"+(ROOT/f"scripts/content/{slug}-revision-supplement.md").read_text()
        recall+="\n"+(ROOT/f"scripts/content/{slug}-recall-supplement.md").read_text()
        for tier,body in [("academic",academic),("revision",revision),("recall",recall)]:
            (folder/f"{tier}.md").write_text(body)
            rid=f"{ident}-grid-{tier}"
            dest=ROOT/"content/chapters"/f"{rid}.md"
            front=dest.read_text().split("---",2)[1]
            refs="\n\n## Source references\n\n"+"\n".join("- "+s["reference"] for s in manifest["sources"])+"\n"
            dest.write_text("---"+front+"---\n"+body+refs)
            ledger.append(dict(resourceId=rid,sha256=hashlib.sha256(dest.read_bytes()).hexdigest(),status="partial-source-review",evidence=EVIDENCE[slug]+" Checked examples, plot and tier consistency."))
    for entry in ledger:
        entry["academicStatus"] = entry["status"]
        entry["sourceReview"] = entry["evidence"]
        entry["sourceEvidence"] = ["NCERT Class IX 2025–26 reprint", "Entrar school worksheets 183, 225, 203, 128, 024"]
    (ROOT/"docs/qa/academic-excellence/maths-old-book-review-ledger.json").write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+"\n")


if __name__=="__main__":
    main()
