#!/usr/bin/env python3
"""Publish reviewed chemistry editions and licensed figures from lesson sources."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SLUGS = ("atoms-molecules", "atom", "mixtures")
IMAGES = {
    "atoms-molecules": ("water.png", "Ball-and-stick model of water", "Ben Mills, Water-3D-balls-A, public domain", "https://commons.wikimedia.org/wiki/File:Water-3D-balls-A.png"),
    "atom": ("bohr-hydrogen.jpg", "Historical Bohr model of hydrogen", "Jia.liu, Bohr model, public domain", "https://commons.wikimedia.org/wiki/File:Bohr_model.jpg"),
    "mixtures": ("distillation.png", "Numbered simple distillation apparatus", "Quantockgoblin, Simple distillation apparatus, public domain", "https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus.png"),
}


def main():
    subprocess.run([sys.executable, str(ROOT / "scripts/content/generate-science-editions.py"), *SLUGS], cwd=ROOT, check=True)
    ledger_path = ROOT / "docs/qa/academic-excellence/math-science-ledger.json"
    ledger = json.loads(ledger_path.read_text())
    evidence = {
        "atoms-molecules": "Compared school slides 224 and NCERT outcomes on chemical combination, formulas, bonding and particle counts. Added charge-balanced examples, mass conservation and worked mole calculations. Visually checked the water model and the linked answers.",
        "atom": "Compared school slides 158 and NCERT outcomes on particles, shells, valency and isotopes. Distinguished historical models from quantum descriptions, mass number from relative atomic mass, and ion charge from proton count. Visually checked the historical hydrogen model and linked answers.",
        "mixtures": "Compared school chapter 091 sections 5.1–5.3 and NCERT outcomes on mixture classification, concentration, solubility and separation. Added worked concentration and cooling examples, method-property comparisons and a numbered apparatus caption. Visually checked the distillation figure and linked answers.",
    }
    for slug in SLUGS:
        ident = f"grade-9-chemistry-{slug}-reviewed"
        folder = ROOT / "content/editions" / ident
        manifest_path = folder / "manifest.json"
        manifest = json.loads(manifest_path.read_text())
        asset, alt, credit, url = IMAGES[slug]
        old_pic = f"__GRID_BASE__/media/grid-science-{slug}.svg"
        image = f"__GRID_BASE__/media/chemistry/{asset}"
        manifest["sources"][1] = {"reference": "GRID original explanations and worked examples", "scope": "Teaching explanations"}
        manifest["sources"].append({"reference": f"{credit} — {url}", "scope": "Illustration; reproduced unchanged"})
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
        for tier in ("academic", "revision", "recall"):
            src = folder / f"{tier}.md"
            body = src.read_text()
            # Replace the complete generated image markdown, preserving surrounding content.
            import re
            body = re.sub(r"!\[[^\]]*\]\(" + re.escape(old_pic) + r"\)", f"![{alt}]({image})\n\n*[{credit}]({url}).*", body)
            if slug == "atom":
                body = body.replace(f"*[{credit}]({url}).*", f"*[{credit}]({url}).* The circular orbit is a historical model; modern quantum theory describes electron probabilities.")
            if slug == "mixtures":
                body = body.replace(f"*[{credit}]({url}).*", f"*[{credit}]({url}).* In the figure, 2 is the boiling vessel, 5 the condenser and 8 the receiving flask.")
            src.write_text(body)
            rid = f"{ident}-grid-{tier}"
            published = ROOT / "content/chapters" / f"{rid}.md"
            front = published.read_text().split("---", 2)[1]
            refs = "\n\n## Source references\n\n" + "\n".join("- " + s["reference"] for s in manifest["sources"]) + "\n"
            published.write_text("---" + front + "---\n" + body + refs)
            entry = next(e for e in ledger if e["resourceId"] == rid)
            entry["sha256"] = hashlib.sha256(published.read_bytes()).hexdigest()
            entry["sourceCandidates"] = [s["reference"] for s in manifest["sources"]] + ["https://ncert.nic.in/pdf/announcement/Syllabus_Secondary_Stage_Phase_I_Grade_9_Part_2.pdf"]
            entry["evidence"] = entry["sourceEvidence"] = evidence[slug] + " Revision and recall checked against academic text. Selected claims reviewed, with no exhaustive independent textbook certification."
    ledger_path.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
