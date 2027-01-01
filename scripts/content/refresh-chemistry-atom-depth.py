#!/usr/bin/env python3
"""Publish scoped atom/molecule depth notes and normalized claim/question evidence."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
SYLLABUS = "https://ncert.nic.in/pdf/announcement/Syllabus_Secondary_Stage_Phase_I_Grade_9_Part_2.pdf"
IMAGE = "https://commons.wikimedia.org/wiki/File:Evolution_of_atomic_models_infographic.svg"
FAMILIES = {
    "atoms-molecules": {
        "assignment": "224",
        "claims": ["Conservation and fixed proportions", "Dalton's theory and limitations", "Ionic and covalent bonding", "Formula unit and mole accounting"],
        "sourceSections": ["Learning outcomes and Dalton's theory", "Valency and formulas", "Molecular and formula unit mass", "Mole concept"],
    },
    "atom": {
        "assignment": "158",
        "claims": ["Evidence for atomic models", "Shells and valency", "Isotopes, isobars and ions", "Mass number versus weighted mean"],
        "sourceSections": ["Discovery of subatomic particles", "Thomson, Rutherford and Bohr models", "Atomic number and mass number", "Ions and electronic configuration"],
    },
}
QUESTION_EVIDENCE = {
    "grid-science-atoms-molecules-mcq": "36 g ÷ 18 g/mol = 2 mol. Only one option has the correct numerical value and unit.",
    "grid-science-atoms-molecules-written": "2 Al³⁺ and 3 O²⁻ give +6 and −6, yielding Al₂O₃. Effective criteria require charge balance and the formula.",
    "grid-science-atom-mcq": "Neutral chlorine has 17 electrons. Cl⁻ has gained one, so it has 18; its proton number is unchanged.",
    "grid-science-atom-written": "Z = 17 gives 17 protons and 17 electrons for a neutral atom. A − Z = 35 − 17 = 18 neutrons.",
}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def main():
    ledger = {
        "schemaVersion": 1,
        "status": "partial-source-review",
        "score": None,
        "sources": {
            "ncert-grade9-part2": {"reference": SYLLABUS, "kind": "official syllabus"},
            "entrar-224": {"reference": "Entrar Chemistry assignment 224, Atoms and Molecules", "kind": "school slides"},
            "entrar-158": {"reference": "Entrar Chemistry assignment 158, Structure of Atom", "kind": "school slides"},
            "takanen-models": {"reference": IMAGE, "kind": "CC BY 3.0 illustration"},
        },
        "resources": [],
        "questions": [],
        "limitations": ["Selected claims and four linked questions reviewed; no exhaustive independent certification."],
    }
    for slug, info in FAMILIES.items():
        ident = f"grade-9-chemistry-{slug}-reviewed"
        folder = ROOT/"content/editions"/ident
        mf = folder/"manifest.json"
        manifest = json.loads(mf.read_text())
        refs = [{"reference": SYLLABUS, "scope": "NCERT Grade 9 syllabus and learning outcomes"}]
        if slug == "atom":
            refs.append({"reference": f"Ville Takanen, Evolution of atomic models infographic, CC BY 3.0 — {IMAGE}", "scope": "Illustration; reproduced unchanged"})
        for ref in refs:
            if ref["reference"] not in [s["reference"] for s in manifest["sources"]]:
                manifest["sources"].append(ref)
        mf.write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+"\n")
        for tier in ("academic", "revision", "recall"):
            path = folder/f"{tier}.md"
            # The marker is unique to this pass, keeping repeated runs idempotent.
            markers = ["\n## Further study — ", "\n## Chemistry depth review",
                       "\n## Bonding and units", "\n## Model and isotope checks", "\n## Recall checks"]
            body = path.read_text()
            for marker in markers:
                body = body.split(marker, 1)[0]
            body = body.rstrip()+"\n"
            extra = ROOT/f"scripts/content/{slug}-depth{'' if tier == 'academic' else '-'+tier}.md"
            if tier == "academic":
                body += "\n" + extra.read_text()
                if slug == "atom":
                    body += "\n![Evolution of four simplified atomic models](__GRID_BASE__/media/chemistry/atomic-models.svg)\n\n*[Ville Takanen, Evolution of atomic models infographic, CC BY 3.0]("+IMAGE+").* [License](https://creativecommons.org/licenses/by/3.0/).\n"
            else:
                body += "\n## Chemistry depth review\n\n" + extra.read_text().replace("## ", "### ", 1)
            # Remove previously appended tier-specific depth blocks on repeat runs.
            path.write_text(body)
            rid = f"{ident}-grid-{tier}"
            dest = ROOT/"content/chapters"/f"{rid}.md"
            front = dest.read_text().split("---", 2)[1]
            source_refs = "\n\n## Source references\n\n"+"\n".join("- "+r["reference"] for r in manifest["sources"])+"\n"
            dest.write_text("---"+front+"---\n"+body+source_refs)
            ledger["resources"].append({
                "resourceId": rid,
                "sha256": digest(dest.read_bytes()),
                "status": "partial-source-review",
                "score": None,
                "sourceIds": ["ncert-grade9-part2", "entrar-"+info["assignment"]] + (["takanen-models"] if slug == "atom" else []),
                "sourceSections": info["sourceSections"],
                "claimsReviewed": info["claims"],
                "tier": tier,
            })
    qfile = (ROOT/"lib/science-questions.ts").read_text()
    questions = json.loads(qfile.split("export const scienceQuestions: PracticeQuestion[] = ",1)[1].removesuffix(";\n"))
    marking = json.loads((ROOT/"lib/math-science-marking.ts").read_text().split(" = ",1)[1].removesuffix(";\n"))
    for q in questions:
        if q["id"] not in QUESTION_EVIDENCE:
            continue
        effective = marking.get(q["id"], q.get("criteria"))
        if q["type"] == "MCQ":
            assert len(q["options"]) == len(set(q["options"]))
            assert q["options"].count(q["answer"]) == 1
        else:
            assert effective and len(effective) >= 2
        ledger["questions"].append({
            "questionId": q["id"], "status": "reviewed-selected-claim",
            "sha256": digest(json.dumps(q, ensure_ascii=False, sort_keys=True, separators=(",",":")).encode()),
            "effectiveCriteria": effective,
            "evidence": QUESTION_EVIDENCE[q["id"]],
        })
    assert len(ledger["questions"]) == len(QUESTION_EVIDENCE)
    for row in ledger["resources"]:
        row["academicStatus"] = row.pop("status")
        row["sourceEvidence"] = [ledger["sources"][key]["reference"] for key in row["sourceIds"]]
    (ROOT/"docs/qa/academic-excellence/chemistry-atom-depth-ledger.json").write_text(json.dumps(ledger["resources"], ensure_ascii=False, indent=2)+"\n")
    (ROOT/"docs/qa/academic-excellence/chemistry-atom-question-review.json").write_text(json.dumps(ledger["questions"], ensure_ascii=False, indent=2)+"\n")


if __name__ == "__main__":
    main()
