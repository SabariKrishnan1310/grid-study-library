#!/usr/bin/env python3
"""Publish three biology families from reviewed sources with normalized evidence."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
FAMILIES = {
    "tissues": {
        "assignment": "161",
        "sections": ["3.1–3.2.4 plant growth and permanent tissues", "3.3–3.6 animal tissues and movement"],
        "claims": ["Meristem positions and growth", "Simple and complex tissues", "Epithelial, connective, muscular and nervous functions", "Joint movement"],
        "sources": [("Nefronus, Xylem and phloem diagram, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Xylem_and_phloem_diagram.svg")],
    },
    "reproduction": {
        "assignment": "069",
        "sections": ["11.1 asexual reproduction", "11.2 flowering plants", "11.3–11.5 variation and human reproduction"],
        "claims": ["Asexual modes", "Gamete fusion and chromosome number", "Pollination versus fertilisation", "Human reproductive structures and development"],
        "sources": [("Electric goat, Chromosomes in mitosis and meiosis, public domain", "https://commons.wikimedia.org/wiki/File:Chromosomes_in_mitosis_and_meiosis.png")],
    },
    "classification": {
        "assignment": "068",
        "sections": ["12.1–12.3 diversity and classification criteria", "12.5–12.8 kingdoms, plant groups and naming", "12.9–12.10 fossils and conservation"],
        "claims": ["Five kingdoms and three domains", "Plant group distinctions", "Taxonomic hierarchy and naming", "Adaptation, fossils and conservation"],
        "sources": [],
    },
}
SYLLABUS = "https://ncert.nic.in/pdf/announcement/Syllabus_Secondary_Stage_Phase_I_Grade_9_Part_2.pdf"


def main():
    subprocess.run([sys.executable, str(ROOT/"scripts/content/generate-science-editions.py"), *FAMILIES], cwd=ROOT, check=True)
    ledger = {
        "schemaVersion": 1,
        "reviewScope": "Selected source-based claims and edition consistency",
        "score": None,
        "sources": {
            "ncert-grade9-part2-syllabus": {"reference": SYLLABUS, "kind": "official syllabus"},
            "entrar-161": {"reference": "Entrar Biology assignment 161, Tissues in Action", "kind": "school handout"},
            "entrar-069": {"reference": "Entrar Biology assignment 069, Reproduction: How Life Continues", "kind": "school handout"},
            "entrar-068": {"reference": "Entrar Biology assignment 068, Patterns in Life", "kind": "school handout"},
            "nefronus-vascular": {"reference": FAMILIES["tissues"]["sources"][0][1], "kind": "CC BY-SA 4.0 illustration"},
            "electric-goat-division": {"reference": FAMILIES["reproduction"]["sources"][0][1], "kind": "public-domain illustration"},
        },
        "resources": [],
    }
    for slug, info in FAMILIES.items():
        ident = f"grade-9-biology-{slug}-reviewed"
        folder = ROOT/"content/editions"/ident
        mf = folder/"manifest.json"
        manifest = json.loads(mf.read_text())
        manifest["sources"].append({"reference": SYLLABUS, "scope": "NCERT Grade 9 syllabus and learning outcomes"})
        for credit, url in info["sources"]:
            manifest["sources"].append({"reference": f"{credit} — {url}", "scope": "Illustration; reproduced unchanged"})
        mf.write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+"\n")
        for tier in ("academic", "revision", "recall"):
            src = folder/f"{tier}.md"
            body = src.read_text()
            extra = ROOT/f"scripts/content/{slug}-depth{'' if tier == 'academic' else '-'+tier}.md"
            body += "\n" + extra.read_text()
            if tier == "academic" and slug == "tissues":
                body += "\n![Water and mineral transport in xylem and organic nutrient transport in phloem](__GRID_BASE__/media/biology/xylem-phloem.svg)\n\n*[Nefronus, Xylem and phloem diagram, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Xylem_and_phloem_diagram.svg).* [License](https://creativecommons.org/licenses/by-sa/4.0/). The arrows show examples of source-to-sink transport.\n"
            if tier == "academic" and slug == "reproduction":
                body += "\n![Simplified chromosome comparison of mitosis and meiosis](__GRID_BASE__/media/biology/mitosis-meiosis.png)\n\n*[Electric goat, public domain](https://commons.wikimedia.org/wiki/File:Chromosomes_in_mitosis_and_meiosis.png).* The upper pathway shows mitosis and the lower pathway meiosis. The figure simplifies chromosome behaviour.\n"
            src.write_text(body)
            rid = f"{ident}-grid-{tier}"
            dest = ROOT/"content/chapters"/f"{rid}.md"
            front = dest.read_text().split("---", 2)[1]
            refs = "\n\n## Source references\n\n"+"\n".join("- "+s["reference"] for s in manifest["sources"])+"\n"
            dest.write_text("---"+front+"---\n"+body+refs)
            ledger["resources"].append({
                "resourceId": rid,
                "sha256": hashlib.sha256(dest.read_bytes()).hexdigest(),
                "status": "partial-source-review",
                "score": None,
                "sourceIds": [f"entrar-{info['assignment']}", "ncert-grade9-part2-syllabus"] + {
                    "tissues": ["nefronus-vascular"],
                    "reproduction": ["electric-goat-division"],
                    "classification": [],
                }[slug],
                "sectionsReviewed": info["sections"],
                "claimsReviewed": info["claims"],
                "tierCheck": "Compared added revision and recall points with academic explanation",
                "limitations": ["Selected claims and figures reviewed; no independent certification of every sentence"],
            })
    dest = ROOT/"docs/qa/academic-excellence/biology-depth-ledger.json"
    for row in ledger["resources"]:
        row["academicStatus"] = row.pop("status")
        row["sourceEvidence"] = [ledger["sources"][key]["reference"] for key in row["sourceIds"]]
    dest.write_text(json.dumps(ledger["resources"], ensure_ascii=False, indent=2)+"\n")


if __name__ == "__main__":
    main()
