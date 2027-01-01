#!/usr/bin/env python3
"""Publish the four reviewed physics families with credited external illustrations."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SLUGS = ("motion", "force", "work-energy", "sound")
IMAGES = {
    "motion": ("velocity-graph.png", "Velocity–time graph and displacement derivation", "Noname22124, displacement for uniform acceleration, CC0 1.0", "https://commons.wikimedia.org/wiki/File:Displacement_formula_for_uniform_acceleration_by_Velocity-Time_Graph.png"),
    "force": ("free-body.png", "Forces on a block on an inclined plane", "SlaveOfExam, free-body diagram, public domain", "https://commons.wikimedia.org/wiki/File:Free_body_diagram.png"),
    "work-energy": ("lever.png", "Three classes of levers", "Pearson Scott Foresman and Encik Tekateki, lever classes, public domain", "https://commons.wikimedia.org/wiki/File:Lever_(PSF).png"),
    "sound": ("sound-wave.png", "Air particles between a loudspeaker and an ear", "School Science Shed, compressions and rarefactions, CC BY 4.0; white background added", "https://commons.wikimedia.org/wiki/File:Compressions_and_rarefactions_in_a_sound_wave.png"),
}
EVIDENCE = {
    "motion": "Compared school handout 248 and NCERT Grade 9 motion outcomes. Expanded signed graph areas, distance/displacement and constant-acceleration braking calculations. Inspected the sourced graph and checked linked answers.",
    "force": "Compared school handout 177 and NCERT force and motion outcomes. Expanded free-body interpretation, impulse and two-body momentum accounting. Inspected the sourced force diagram and checked linked answers.",
    "work-energy": "Compared school handout 094 sections 7.6.1–7.6.3 and NCERT work/energy outcomes. Expanded work-energy, power, lever balance and efficiency calculations. Inspected sourced lever classes and checked linked answers.",
    "sound": "Compared school handout 057 and NCERT sound outcomes. Expanded frequency, wavelength, wave-medium changes, echo distance and hearing ranges. Inspected sourced particle illustration and checked linked answers.",
}


def main():
    subprocess.run([sys.executable, str(ROOT / "scripts/content/generate-science-editions.py"), *SLUGS], cwd=ROOT, check=True)
    ledger_path = ROOT / "docs/qa/academic-excellence/physics-review-ledger.json"
    ledger = []
    for slug in SLUGS:
        ident = f"grade-9-physics-{slug}-reviewed"
        folder = ROOT / "content/editions" / ident
        manifest_path = folder / "manifest.json"
        manifest = json.loads(manifest_path.read_text())
        asset, alt, credit, url = IMAGES[slug]
        old_pic = f"__GRID_BASE__/media/grid-science-{slug}.svg"
        image = f"__GRID_BASE__/media/physics/{asset}"
        manifest["sources"][1] = {"reference": "GRID original explanations and worked examples", "scope": "Teaching explanations"}
        manifest["sources"].append({"reference": f"{credit} — {url}", "scope": "Illustration"})
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
        for tier in ("academic", "revision", "recall"):
            src = folder / f"{tier}.md"
            body = re.sub(r"!\[[^\]]*\]\(" + re.escape(old_pic) + r"\)", f"![{alt}]({image})\n\n*[{credit}]({url}).*", src.read_text())
            if slug == "force":
                body = body.replace(f"*[{credit}]({url}).*", f"*[{credit}]({url}).* W is weight, N is the normal force and F is friction.")
            if slug == "motion":
                body = body.replace(f"*[{credit}]({url}).*", f"*[{credit}]({url}).* The rectangle and triangle together give displacement for constant acceleration.")
            if slug == "sound":
                body = body.replace(f"*[{credit}]({url}).*", f"*[{credit}]({url}).* [License](https://creativecommons.org/licenses/by/4.0/).")
            src.write_text(body)
            rid = f"{ident}-grid-{tier}"
            published = ROOT / "content/chapters" / f"{rid}.md"
            front = published.read_text().split("---", 2)[1]
            refs = "\n\n## Source references\n\n" + "\n".join("- " + s["reference"] for s in manifest["sources"]) + "\n"
            published.write_text("---" + front + "---\n" + body + refs)
            ledger.append({"resourceId": rid, "sha256": hashlib.sha256(published.read_bytes()).hexdigest(), "status": "partial-source-review", "evidence": EVIDENCE[slug] + " Revision and recall checked against academic text. This is a selected-claim review.", "sources": [s["reference"] for s in manifest["sources"]]})
    for entry in ledger:
        entry["academicStatus"] = entry["status"]
        entry["sourceReview"] = entry["evidence"]
        entry["sourceEvidence"] = entry["sources"]
    ledger_path.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
