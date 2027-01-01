#!/usr/bin/env python3
"""Review the Kannada lesson against the private school notes, assignment 228."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
MARK = "## ಪಾಠದ ಸಾಕ್ಷ್ಯ ಮತ್ತು ಅಭ್ಯಾಸ"
LESSONS = ROOT / "scripts/content/kannada-lessons.json"
rows = json.loads(LESSONS.read_text())
row = next(r for r in rows if r[0] == "prajanishthe")
row[4] = [
    ["ಪರಿಚಯ", "ಸಾ. ಶಿ. ಮರುಳಯ್ಯರ ಪ್ರಜಾನಿಷ್ಠೆ ಪಾಠದಲ್ಲಿ ಶಾಂತಲಾದೇವಿಯ ಪ್ರಜಾಹಿತದ ಮನೋಭಾವ ಮುಖ್ಯವಾಗಿದೆ. ಪಾಠವು ನಾಟ್ಯ ಮಯೂರಿ ಕೃತಿಯಿಂದ ಆಯ್ದ ಭಾಗವಾಗಿದೆ."],
    ["ಗ್ರಾಮದ ನ್ಯಾಯ", "ಬನದಮ್ಮನ ಹಳ್ಳಿಯ ಬೀರಣ್ಣ ಮತ್ತು ಈರಣ್ಣ ಹೊನ್ನಿನ ವಿಷಯದಲ್ಲಿ ಒಬ್ಬರಿಗೊಬ್ಬರು ಅದನ್ನು ಸೇರಿಸಬೇಕೆಂದು ಹೇಳುತ್ತಾರೆ. ಊರಿನ ಮುಖಂಡ ಕೇತಮಲ್ಲ ಅದನ್ನು ರಾಜ್ಯದ ಬೊಕ್ಕಸಕ್ಕೆ ಸೇರಿಸಲು ಸೂಚಿಸುತ್ತಾನೆ. ಶಾಂತಲಾ ಅದು ಪ್ರಜೆಗಳ ಬೆವರಿನ ಫಲವೆಂದು ಹೇಳುತ್ತಾಳೆ."],
    ["ಯುದ್ಧದ ಸಂದರ್ಭ", "ವಿಷ್ಣುವರ್ಧನನು ಸೆರೆಸಿಕ್ಕ ಸೈನಿಕರ ಮೇಲೆ ದೌರ್ಜನ್ಯ ನಡೆಸುವುದನ್ನೂ ಸೋತವರನ್ನು ಲೂಟಿ ಮಾಡುವುದನ್ನೂ ನಿರಾಕರಿಸುತ್ತಾನೆ. ಯುದ್ಧದಲ್ಲಿ ಜಯದ ಜೊತೆಗೆ ಮಾನವೀಯತೆಯೂ ಮುಖ್ಯವೆಂಬುದನ್ನು ಈ ಸಂದರ್ಭ ಸೂಚಿಸುತ್ತದೆ."],
    ["ಶಾಂತಲೆಯ ತೀರ್ಪು", "ಗ್ರಾಮದವರು ಹೊನ್ನನ್ನು ರಾಜ್ಯದ ಕ್ಷೇಮಕ್ಕೆ ನೀಡಲು ಬಯಸುತ್ತಾರೆ. ಶಾಂತಲಾ ಅದನ್ನು ದ್ವಾರಸಮುದ್ರದಲ್ಲಿ ಹೊಯ್ಸಳ ಶೈಲಿಯ ಕಲಾತ್ಮಕ ದೇವಾಲಯ ನಿರ್ಮಾಣಕ್ಕೆ ಬಳಸಲು ತೀರ್ಮಾನಿಸುತ್ತಾಳೆ. "],
]
LESSONS.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n")
DATA = {
 "academic": """### ಎರಡು ನಿರ್ಧಾರಗಳನ್ನು ಹೋಲಿಸಿ

ಬೀರಣ್ಣ ಹೊಲವನ್ನು ಈರಣ್ಣನಿಗೆ ಮಾರಿದ್ದನು. ಈರಣ್ಣನು ಉಳುವಾಗ ಹೊನ್ನು ಸಿಕ್ಕಿತು. ಈರಣ್ಣ ಅದನ್ನು ಬೀರಣ್ಣನಿಗೆ ಕೊಡಲು ಬಯಸಿದನು. ಬೀರಣ್ಣ ಹೊಲವನ್ನು ಮಾರಿದ ಮೇಲೆ ಅದು ಈರಣ್ಣನದೇ ಎಂದು ಹೇಳಿದನು. ಇಬ್ಬರೂ ತಮ್ಮ ಹಕ್ಕಿಗಿಂತ ಪ್ರಾಮಾಣಿಕತೆಗೆ ಬೆಲೆ ಕೊಟ್ಟದ್ದನ್ನು ಗಮನಿಸಿ.

ಕೇತಮಲ್ಲನು ಹೊನ್ನನ್ನು ರಾಜ್ಯದ ಬೊಕ್ಕಸಕ್ಕೆ ಸೇರಿಸಲು ಸೂಚಿಸಿದನು. ಮರೆಯಲ್ಲಿ ನಿಂತಿದ್ದ ಶಾಂತಲಾ ಅದನ್ನು ಪ್ರಜೆಗಳ ಬೆವರಿನ ಫಲವೆಂದು ಹೇಳಿದಳು. ಜನರು ರಾಜ್ಯದ ಕ್ಷೇಮಕ್ಕಾಗಿ ಹೊನ್ನನ್ನು ನೀಡಲು ಬಯಸಿದಾಗ, ಅದನ್ನು ಕಲಾತ್ಮಕ ದೇವಾಲಯ ನಿರ್ಮಾಣಕ್ಕೆ ಬಳಸುವ ತೀರ್ಪು ನೀಡಿದಳು.

### ಸಂದರ್ಭವನ್ನು ವಿವರಿಸಿ

ತಲಕಾಡಿನ ಯುದ್ಧದ ನಂತರ ವಿಷ್ಣುವರ್ಧನನು ಸೆರೆಸಿಕ್ಕ ಸೈನಿಕರ ಮೇಲೆ ದೌರ್ಜನ್ಯ ನಡೆಸಬಾರದೆಂದು ಹೇಳಿದನು. ಸೋತವರ ಸಂಪತ್ತನ್ನು ಲೂಟಿ ಮಾಡುವುದು ಯುದ್ಧಧರ್ಮವಲ್ಲ ಎಂಬ ಅವನ ನಿಲುವು ಪ್ರಜಾನಿಷ್ಠೆಯ ವಿಚಾರಕ್ಕೆ ಹಿನ್ನೆಲೆಯಾಗುತ್ತದೆ.

**ಮಾದರಿ ಉತ್ತರ** — ಹೊನ್ನು ಪ್ರಜೆಗಳ ಶ್ರಮದ ಫಲವೆಂದು ಶಾಂತಲಾ ಗುರುತಿಸುತ್ತಾಳೆ. ಜನರು ಅದನ್ನು ರಾಜ್ಯದ ಕ್ಷೇಮಕ್ಕೆ ನೀಡಲು ಬಯಸಿದಾಗ ಅವಳು ದೇವಾಲಯದ ನಿರ್ಮಾಣಕ್ಕೆ ಬಳಸಲು ತೀರ್ಮಾನಿಸುತ್ತಾಳೆ. ಈ ತೀರ್ಪಿನಲ್ಲಿ ಪ್ರಜೆಗಳ ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಆಡಳಿತದ ಹೊಣೆಗಾರಿಕೆ ಕಾಣುತ್ತವೆ.""",
 "revision": """- ಬೀರಣ್ಣ ಮತ್ತು ಈರಣ್ಣ → ಹೊಲದ ಮಾರಾಟ, ದೊರೆತ ಹೊನ್ನು, ಪರಸ್ಪರ ಹಕ್ಕು ನೀಡುವ ಮನಸ್ಸು.
- ಕೇತಮಲ್ಲ → ಹೊನ್ನು ಬೊಕ್ಕಸಕ್ಕೆ ಸೇರಿಸುವ ಸಲಹೆ.
- ಶಾಂತಲಾ → ಹೊನ್ನು ಪ್ರಜೆಗಳ ಬೆವರಿನ ಫಲ ಎಂಬ ನಿಲುವು.
- ದೇವಾಲಯ → ಜನರ ಒಪ್ಪಿಗೆಯ ಬಳಿಕ ಕಲಾತ್ಮಕ ನಿರ್ಮಾಣಕ್ಕೆ ಬಳಕೆ.
- ವಿಷ್ಣುವರ್ಧನ → ಸೆರೆಸಿಕ್ಕವರ ಮೇಲೆ ದೌರ್ಜನ್ಯಕ್ಕೆ ವಿರೋಧ.""",
 "recall": """೧. ಹೊಲವನ್ನು ಯಾರಿಗೆ ಮಾರಲಾಗಿತ್ತು? ಹೊನ್ನು ಸಿಕ್ಕಾಗ ಇಬ್ಬರೂ ಏಕೆ ಅದನ್ನು ಇನ್ನೊಬ್ಬರಿಗೆ ಕೊಡಲು ಬಯಸಿದರು?
೨. ಕೇತಮಲ್ಲನ ಸಲಹೆಗೆ ಶಾಂತಲಾ ನೀಡಿದ ಕಾರಣವೇನು?
೩. ಜನರ ಇಚ್ಛೆ ತಿಳಿದ ನಂತರ ಶಾಂತಲಾ ಯಾವ ತೀರ್ಪು ನೀಡಿದಳು?
೪. ಯುದ್ಧದ ನಂತರ ವಿಷ್ಣುವರ್ಧನನು ಯಾವ ನಡವಳಿಕೆಯನ್ನು ವಿರೋಧಿಸಿದನು?""",
}
ledger=[]
for tier, supplement in DATA.items():
    rid=f"grade-9-kannada-prajanishthe-reviewed-grid-{tier}"
    path=ROOT/"content/chapters"/f"{rid}.md"
    body=path.read_text()
    if MARK in body:
        body=body.split("\n"+MARK,1)[0].rstrip()+"\n\n## Source references"+body.split("\n## Source references",1)[1]
    replacements={
      "ಬನದಮ್ಮನ ಹಳ್ಳಿಯ ಜನರು ಪ್ರಾಮಾಣಿಕರಾಗಿದ್ದಾರೆ. ನೆಲದಲ್ಲಿ ದೊರೆತ ಸಂಪತ್ತಿನ ಮೇಲೆ ಜನರ ದುಡಿಮೆಯ ಹಕ್ಕನ್ನು ಶಾಂತಲಾ ಗುರುತಿಸುತ್ತಾಳೆ.": row[4][1][1],
      "ದ್ವಾರಸಮುದ್ರದಲ್ಲಿ ದೇವಾಲಯಗಳನ್ನು ಕಟ್ಟಿಸಲು ಸಂಪತ್ತನ್ನು ಬಳಸಬೇಕೆಂದು ಶಾಂತಲಾ ನಿರ್ಧರಿಸುತ್ತಾಳೆ. ಕೆತಮಲ್ಲ ನಾಯಕನ ಹೆಸರಿನಲ್ಲಿ ಕಟ್ಟಿಸುವಂತೆ ಊರಿನ ಜನರು ಒತ್ತಾಯಿಸುತ್ತಾರೆ.": row[4][3][1],
      "ಶಾಂತಲೇಶ್ವರ ಮತ್ತು ಹೊಯ್ಸಳೇಶ್ವರ ಎಂಬ ಹೆಸರುಗಳನ್ನು ಜನರು ಹರ್ಷದಿಂದ ಸ್ವೀಕರಿಸುತ್ತಾರೆ. ನಿರ್ಧಾರದಲ್ಲಿ ಪ್ರಜಾಹಿತ ಮತ್ತು ಜನರ ಪ್ರಾಮಾಣಿಕತೆಗೆ ಇರುವ ಸಂಬಂಧವನ್ನು ವಿವರಿಸಿ.": "ಶಾಂತಲೆಯ ತೀರ್ಪಿನಲ್ಲಿ ಪ್ರಜೆಗಳ ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಆಡಳಿತದ ಹೊಣೆಗಾರಿಕೆಯ ಸಂಬಂಧವನ್ನು ವಿವರಿಸಿ.",
      "ಸಾ. ಶಿ. ಮರುಳಯ್ಯರ ಪ್ರಜಾನಿಷ್ಠೆ ಪಾಠದಲ್ಲಿ ಶಾಂತಲಾದೇವಿಯ ಪ್ರಜಾಹಿತದ ಮನೋಭಾವ ಮುಖ್ಯವಾಗಿದೆ.": row[4][0][1],
    }
    for old,new in replacements.items(): body=body.replace(old,new)
    body=body.replace("ಶಾಂತಲೇಶ್ವರ ಮತ್ತು ಹೊಯ್ಸಳೇಶ್ವರ ಎಂಬ ಹೆಸರುಗಳನ್ನು ಜನರು ಹರ್ಷದಿಂದ ಸ್ವೀಕರಿಸುತ್ತಾರೆ.", "ಶಾಂತಲೆಯ ತೀರ್ಪಿನಲ್ಲಿ ಪ್ರಜೆಗಳ ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಆಡಳಿತದ ಹೊಣೆಗಾರಿಕೆ ಕಾಣುತ್ತವೆ.")
    body=body.replace("।.","।")
    body=body.replace("## Source references",f"{MARK}\n\n{supplement}\n\n## Source references",1)
    path.write_text(body)
    (ROOT/"content/editions/grade-9-kannada-prajanishthe-reviewed"/f"{tier}.md").write_text(body.split("---",2)[2].lstrip())
    ledger.append({"resourceId":rid,"sha256":hashlib.sha256(path.read_bytes()).hexdigest(),
                   "academicStatus":"partial-source-review","sourceEvidence":["Entrar II Language Kannada assignment 228, ಪ್ರಜಾನಿಷ್ಠೆ, pp. 1–4"],
                   "sourceSha256":"d7669756950f3a62627a0ba8a8f1343f4a9b839616332224fa0d229a96b5dde2",
                   "scope":"Visually compared school notes on plot, names, decisions, author and contextual questions; added original tier-specific explanations.",
                   "limits":"School lesson notes are a secondary source. Full textbook and independent native-speaker review remain unverified. Private attachment is not published."})
(ROOT/"docs/qa/academic-excellence/kannada-prajanishthe-ledger.json").write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+"\n")
print("Updated",len(ledger),"resources")
