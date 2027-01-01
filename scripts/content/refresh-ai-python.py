#!/usr/bin/env python3
"""Render the source-expanded Grade 9 Python study editions and published pages."""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[2]
data = json.loads((ROOT / "scripts/content/ai-python-study.json").read_text())
sections, programs = data["sections"], data["programs"]
ident = "grade-9-ai-python-reviewed"
folder = ROOT / "content/editions" / ident
folder.mkdir(parents=True, exist_ok=True)
sources = [
    {"reference": "Entrar Grade IX Python Content Manual, assignment 046", "scope": "School portion, printed pages 3–72 and 75–85"},
    {"reference": "CBSE 417 Class IX curriculum 2026–27, Unit 5", "url": "https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf", "scope": "Unit 5 and Part C practical work"},
    {"reference": "Python tutorial — introduction", "url": "https://docs.python.org/3/tutorial/introduction.html", "scope": "Values and operators"},
    {"reference": "Python tutorial — control flow", "url": "https://docs.python.org/3/tutorial/controlflow.html", "scope": "Conditions and iteration"},
    {"reference": "Python tutorial — data structures", "url": "https://docs.python.org/3/tutorial/datastructures.html", "scope": "List operations"},
]
manifest = dict(id=ident, title="Introduction to Python", subject="Artificial Intelligence", grade=9, board="CBSE", chapter=0, sources=sources)
(folder / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
flowchart = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 350" role="img" aria-labelledby="title desc">
<title id="title">Even or odd flowchart</title>
<desc id="desc">Read an integer, test whether its remainder on division by two is zero, print Even or Odd, then end.</desc>
<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2865a0"/></marker></defs>
<rect width="560" height="350" rx="12" fill="#f4f8ff"/>
<g fill="#dceaff" stroke="#2865a0" stroke-width="2">
<ellipse cx="280" cy="35" rx="50" ry="19"/>
<path d="M210 68 H365 L350 104 H195Z"/>
<path d="M280 118 L365 164 L280 210 L195 164Z"/>
<path d="M35 224 H195 L180 259 H20Z"/>
<path d="M380 224 H540 L525 259 H365Z"/>
<ellipse cx="280" cy="320" rx="50" ry="19"/>
</g>
<g fill="none" stroke="#2865a0" stroke-width="2" marker-end="url(#arrow)">
<path d="M280 54 V68"/><path d="M280 104 V118"/>
<path d="M195 164 H108 V224"/><path d="M365 164 H453 V224"/>
<path d="M100 259 V283 H260 V302"/><path d="M445 259 V283 H300 V302"/>
</g>
<g font-family="Arial,sans-serif" font-size="15" text-anchor="middle" fill="#162238">
<text x="280" y="40">Start</text><text x="280" y="91">Read n</text>
<text x="280" y="160">n % 2</text><text x="280" y="179">== 0?</text>
<text x="150" y="155">Yes</text><text x="410" y="155">No</text>
<text x="108" y="247">Print Even</text><text x="453" y="247">Print Odd</text><text x="280" y="325">End</text>
</g></svg>\n"""
(ROOT / "public/media/grid-ai-python-flowchart.svg").write_text(flowchart)
visual = "![Introduction to Python study model](__GRID_BASE__/media/grid-ai-python.svg)"
academic = ["## Visual model", visual, "## Study scope", "The school portion covers manual pages 3–72 and 75–85. Pages 73–74 and the later packages chapter are outside this portion. The practical examples below are original exercises aligned with the listed topics."]
for heading, explanation, check_heading, check in sections:
    if heading == "Algorithms and flowcharts":
        academic.extend(["## Decision flowchart", "![Even or odd decision flowchart](__GRID_BASE__/media/grid-ai-python-flowchart.svg)"])
    academic.extend(["## " + heading, explanation, "### " + check_heading, check])
academic.append("## Practical program collection")
for index, (title, code, stdin, stdout) in enumerate(programs, 1):
    academic.extend([f"### {index}. {title}", "~~~python\n" + code + "\n~~~", "Expected output for the sample input\n\n~~~text\n" + stdout.rstrip("\n") + "\n~~~"])
    if stdin:
        academic.append("Enter these values in order\n\n~~~text\n" + stdin.rstrip("\n") + "\n~~~")
academic.extend(["## Check and explain", "### What is the difference between = and ==?", "The first assigns a value to a name. The second compares two values for equality."])
revision = ["## Revision guide", visual]
recall = ["## Recall checklist", visual]
for heading, explanation, check_heading, check in sections:
    revision.extend(["### " + heading, explanation, "**" + check_heading + "** · " + check])
    recall.append("- **" + heading + "** · " + explanation.split(". ")[0].rstrip(".") + ".")
revision.extend(["## Practical checks", "Trace a program using normal input and a boundary value. Check the output against the Academic Edition program collection."])
recall.extend(["## Test yourself", "Explain an input conversion, a branch, a loop and a list operation without looking."])
bodies = {"academic": academic, "revision": revision, "recall": recall}
for tier, parts in bodies.items():
    body = "\n\n".join(parts) + "\n"
    (folder / (tier + ".md")).write_text(body)
    refs = "\n\n## Source references\n\n" + "\n".join("- " + ("[" + s["reference"] + "](" + s["url"] + ")" if "url" in s else s["reference"]) for s in sources) + "\n"
    for base in (ident + "-grid-", "grade-9-ai-python-study-grid-"):
        target = ROOT / "content/chapters" / (base + tier + ".md")
        front = target.read_text().split("---", 2)[1]
        target.write_text("---" + front + "---\n" + body + refs)
