#!/usr/bin/env python3
"""Publish four reviewed Ganita Manjari families and their original mathematical plots."""
from pathlib import Path
import hashlib
import html
import json

ROOT = Path(__file__).resolve().parents[2]
SLUGS = ("coordinates", "sequences", "data", "two-variables")
TEXTBOOKS = dict(zip(SLUGS, ("iemh101", "iemh108", "iemh202", "iemh205")))
EVIDENCE = {
    "coordinates": "Compared NCERT Ganita Manjari Part I chapter 1 §§1.3–1.4 and school assignment 227. Added general distance, axis cases and reflection checks.",
    "sequences": "Compared NCERT Part I chapter 8 §§8.2–8.6 and school worksheet 058. Added AP sums, two-term inference, GP sign ambiguity and exponential change.",
    "data": "Compared NCERT Part II chapter 10 §§10.1–10.2 and school chapter 017. Added weighted means, mixtures and stacked-column interpretation.",
    "two-variables": "Compared NCERT Part II chapter 13 §§13.1–13.6 and school chapter 020. Added slope-intercept, substitution, elimination and line relationships.",
}


def text(x, y, value, size=15, color="#192b42", anchor="start"):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" text-anchor="{anchor}">{html.escape(str(value))}</text>'


def line(x1, y1, x2, y2, color="#8294ab", width=1, dash=""):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}" stroke-dasharray="{dash}"/>'


def circle(x, y, color="#087d79"):
    return f'<circle cx="{x}" cy="{y}" r="5" fill="{color}" stroke="white" stroke-width="1.5"/>'


def grid(x0, y0, unit, xmin, xmax, ymin, ymax):
    p = []
    for x in range(xmin, xmax + 1):
        xx = x0 + x * unit
        p += [line(xx, y0-ymax*unit, xx, y0-ymin*unit, "#d8e3f0"), text(xx, y0+18, x, 11, anchor="middle") if x else ""]
    for y in range(ymin, ymax + 1):
        yy = y0 - y * unit
        p += [line(x0+xmin*unit, yy, x0+xmax*unit, yy, "#d8e3f0"), text(x0-8, yy+4, y, 11, anchor="end") if y else ""]
    p += [line(x0+xmin*unit,y0,x0+xmax*unit,y0,"#192b42",2), line(x0,y0-ymax*unit,x0,y0-ymin*unit,"#192b42",2),
          text(x0+xmax*unit+8,y0+5,"x"),text(x0+7,y0-ymax*unit-8,"y"),text(x0-8,y0+16,"0",11,anchor="end")]
    return p


def figure(slug):
    p = []
    if slug == "coordinates":
        x0,y0,u = 250,215,42
        p += grid(x0,y0,u,-4,3,-3,3)
        A=(x0-3*u,y0-2*u); B=(x0+u,y0+u); C=(x0+u,y0-2*u)
        p += [line(*A,*C,"#2865a0",2,"5 4"),line(*C,*B,"#2865a0",2,"5 4"),line(*A,*B,"#087d79",3),
              circle(*A),circle(*B),circle(*C),text(A[0]-8,A[1]-10,"A(−3, 2)",13),
              text(B[0]+8,B[1]+18,"B(1, −1)",13),text(C[0]+8,C[1]-8,"C",13),
              text(448,120,"Horizontal Δx = 4",16),text(448,148,"Vertical Δy = −3",16),
              text(448,187,"AB = √(16 + 9)",16),text(448,215,"AB = 5 units",18,"#087d79")]
    elif slug == "sequences":
        x0,y0,dx,dy=85,315,86,14
        for n in range(6):
            x=x0+n*dx
            p += [line(x,65,x,y0,"#d8e3f0"),text(x,y0+22,n,13,anchor="middle")]
        for value in range(0,19,3):
            y=y0-value*dy
            p += [line(x0,y,x0+5*dx,y,"#d8e3f0"),text(x0-12,y+4,value,12,anchor="end")]
        p += [line(x0,y0,x0+5*dx+12,y0,"#192b42",2),line(x0,y0,x0,60,"#192b42",2),text(520,350,"Position n"),text(28,62,"Term")]
        for n in range(1,6):
            x=x0+n*dx;y=y0-(3*n+1)*dy
            p += [circle(x,y),text(x+9,y-9,3*n+1,14,"#087d79")]
    elif slug == "data":
        base=310;scale=38
        for n in range(7):
            y=base-n*scale
            p += [line(90,y,510,y,"#d8e3f0"),text(78,y+4,n,13,anchor="end")]
        for x,lo,hi,name in [(165,3,2,"Group A"),(340,2,4,"Group B")]:
            for y,h,c in [(base-lo*scale,lo*scale,"#087d79"),(base-(lo+hi)*scale,hi*scale,"#2865a0")]:
                p += [f'<rect x="{x}" y="{y}" width="85" height="{h}" fill="{c}" rx="2"/>']
            p += [text(x+42,base+23,name,15,anchor="middle"),text(x+42,base-(lo+hi)*scale-9,lo+hi,15,anchor="middle")]
        p += [text(530,112,"Q",16,"#2865a0"),text(530,140,"P",16,"#087d79"),text(90,60,"Count")]
    elif slug == "two-variables":
        x0,y0,u=235,258,36
        p += grid(x0,y0,u,-2,5,-2,5)
        # Clip endpoints to the plotted grid rectangle.
        def xy(x,y): return x0+x*u,y0-y*u
        p += [line(*xy(-1,5),*xy(5,-1),"#2865a0",3),
              line(*xy(0,-2),*xy(3.5,5),"#087d79",3),circle(*xy(2,2)),
              text(*[xy(2,2)[0]+9,xy(2,2)[1]-9],"(2, 2)",14),
              text(458,118,"Blue  x + y = 4",15,"#2865a0"),text(458,148,"Teal  y = 2x − 2",15,"#087d79"),
              text(458,189,"Intersection",15),text(458,215,"(2, 2)",17)]
    title = {"coordinates":"Distance in the coordinate plane","sequences":"An arithmetic progression",
             "data":"Stacked counts by group","two-variables":"Two intersecting lines"}[slug]
    svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" role="img" font-family="Arial,sans-serif"><title>'+html.escape(title)+'</title><rect width="640" height="380" rx="14" fill="#f5f9ff"/>'+text(20,29,title,20)+"".join(p)+"</svg>\n"
    out = ROOT / "public/media/maths-reviewed"
    out.mkdir(exist_ok=True, parents=True)
    (out / f"{slug}.svg").write_text(svg)


def main():
    rows = {row[0]: row for row in json.loads((ROOT/"scripts/content/maths-lessons.json").read_text())}
    checks = json.loads((ROOT/"scripts/content/diagnostic-checks.json").read_text())
    ledger = []
    for slug in SLUGS:
        _,title,source,kind,labels,sections,qa = rows[slug]
        figure(slug)
        ident = f"grade-9-maths-{slug}-reviewed"
        folder = ROOT / "content/editions" / ident
        manifest = dict(id=ident,title=title,subject="Mathematics",grade=9,board="CBSE",chapter=0,sources=[
            dict(reference=f"Entrar Mathematics assignment {source}",scope="School chapter material"),
            dict(reference=f"https://ncert.nic.in/textbook/pdf/{TEXTBOOKS[slug]}.pdf",scope="NCERT Ganita Manjari chapter"),
            dict(reference="GRID original worked examples and mathematical plots",scope="Teaching explanations and figures")])
        (folder/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
        pic = f"![{title} mathematical plot](__GRID_BASE__/media/maths-reviewed/{slug}.svg)"
        academic = "## Visual model\n\n"+pic+"\n\n"+"\n\n".join("## "+h+"\n\n"+b for h,b in sections)+"\n\n## Check and explain\n\n### "+qa[0]+"\n\n"+qa[1]+"\n"
        revision = "## Revision guide\n\n"+"\n\n".join("- **"+h+"** — "+b for h,b in sections if h!="Worked example")+"\n\n"+pic+"\n\n## Worked check\n\n**"+qa[0]+"**\n\n"+qa[1]+"\n"
        recall = "## Recall checklist\n\n"+"\n\n".join("- **"+h+"** — "+b.split(". ")[0].rstrip(".")+"." for h,b in sections)+"\n\n"+pic+"\n\n## Test yourself\n\n"+qa[0]+"\n"
        academic += "\n"+(ROOT/f"scripts/content/{slug}-supplement.md").read_text()
        question, explanation = checks[slug]
        academic += "\n## Diagnose a misconception\n\n"+question+"\n\n**Reasoning:** "+explanation+"\n"
        revision += "\n"+(ROOT/f"scripts/content/{slug}-revision-supplement.md").read_text()
        recall += "\n"+(ROOT/f"scripts/content/{slug}-recall-supplement.md").read_text()
        for tier,body in [("academic",academic),("revision",revision),("recall",recall)]:
            (folder/f"{tier}.md").write_text(body)
            rid=f"{ident}-grid-{tier}"
            dest=ROOT/"content/chapters"/f"{rid}.md"
            front=dest.read_text().split("---",2)[1]
            refs="\n\n## Source references\n\n"+"\n".join("- "+s["reference"] for s in manifest["sources"])+"\n"
            dest.write_text("---"+front+"---\n"+body+refs)
            ledger.append(dict(resourceId=rid,sha256=hashlib.sha256(dest.read_bytes()).hexdigest(),
                               status="partial-source-review",evidence=EVIDENCE[slug]+" Checked plot coordinates and tier consistency."))
    for entry in ledger:
        entry["academicStatus"] = entry["status"]
        entry["sourceReview"] = entry["evidence"]
        entry["sourceEvidence"] = ["NCERT Ganita Manjari Part I", "Entrar mathematics assignments 227, 058, 017, 020"]
    (ROOT/"docs/qa/academic-excellence/maths-new-book-review-ledger.json").write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+"\n")


if __name__=="__main__":
    main()
