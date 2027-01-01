#!/usr/bin/env python3
"""Add original, evidence-led Beehive prose practice without changing shared questions."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
MARK = "## Evidence-led reading practice"
BOOK = "https://talktomeindia.org/wp-content/uploads/2020/05/NCERT-Class-IX-English-Textbook-Beehive.pdf"
DATA = {
    "sound-of-music": {
        "reference": "NCERT Beehive, The Sound of Music, Parts I–II",
        "url": "https://www.ncert.nic.in/pdf/notice/BhashaSangamMazineIV.pdf#page=49",
        "academic": """### Explain a method

Forbes tunes two drums to different notes and asks Evelyn to sense the sounds in another way. She notices the higher drum through the upper part of her body and the lower drum below her waist. Later, a wooden platform lets vibrations reach her through her bare feet. These details explain an acquired listening method. The account does not suggest that she recovered her hearing.

### Explain an artistic contribution

The chapter distinguishes the shehnai’s traditional association with ceremonies from Bismillah Khan’s work bringing it to the classical concert stage. His 1938 radio opportunity and his 1947 Red Fort performance illustrate its widening public role. His attachment to Benares helps explain his refusal to move to the United States to head a school.

### Compare with evidence

Evelyn’s practice develops a way to experience sound through vibration. Bismillah’s practice and performances extend the reach of a traditional instrument. Both examples support an argument about sustained work, while their contributions remain distinct.""",
        "revision": """- Forbes → two tuned drums → different bodily vibrations.
- Wooden platform → bare feet → a way to sense vibrations.
- Ali Bux → lessons in Benares → shehnai practice.
- Radio in 1938 and Red Fort in 1947 → wider public performance.
- Exam answer → name the challenge, action and result for each musician.""",
        "recall": """1. How did Forbes’s drums help? Different notes produced vibrations Evelyn could distinguish through her body.
2. What changed in the shehnai’s public role? Bismillah helped bring it to the classical concert stage.
3. Why did Bismillah decline the US proposal? He would miss Benares and the Ganga, even if the school reproduced the temples.""",
    },
    "truly-beautiful-mind": {
        "reference": "NCERT Beehive, A Truly Beautiful Mind",
        "url": "https://www.ncert.nic.in/textbook/pdf/iebe104.pdf",
        "academic": """### Distinguish character from achievement

The account contrasts Einstein’s good marks with his dislike of rigid school routines. His decision to continue his education in Switzerland therefore should not be explained as a simple failure at school. At the Bern patent office, he developed ideas for theoretical physics alongside his employment.

### Read the chronology carefully

The chapter describes four papers in 1905 and links his later work on gravity with the 1919 eclipse observations. The Nobel Prize associated with 1921 recognised his work on the photoelectric effect. Keep this additional historical detail separate from the chapter’s discussion of relativity.

### Explain the title

Einstein’s scientific originality forms one part of the title’s meaning. His 1939 warning to Roosevelt about the possibility of a German atomic weapon and his later peace advocacy show concern for public consequences. The account does not establish that his letter alone caused the atomic bomb to be built.

**Model answer** — The title joins intellectual originality with concern for humanity. Einstein’s work on relativity changed ideas about space and time, while his later advocacy of peace shows his concern about the destructive use of science.""",
        "revision": """- Munich → good marks, dislike of regimentation.
- Bern, 1902 → patent office; 1905 → four papers.
- 1919 → eclipse observations supporting light bending.
- 1939 → warning to Roosevelt; later → peace advocacy.
- Title → pair one scientific achievement with one humanitarian action.""",
        "recall": """1. Why did Einstein leave the Munich school? He disliked its rigid routines despite doing well academically.
2. What was the purpose of the Roosevelt letter? To warn of the danger of Nazi Germany developing atomic weapons.
3. Why is the title broader than scientific genius? It also values his concern for peace and humanity.""",
    },
    "my-childhood": {
        "reference": "NCERT Beehive, My Childhood, A.P.J. Abdul Kalam",
        "url": "https://www.ncert.nic.in/pdf/notice/BhashaSangamMazineIV.pdf#page=50",
        "academic": """### Read the home and work episodes

Kalam describes a materially simple but secure childhood in Rameswaram. His father Jainulabdeen avoids unnecessary luxuries while the family has what it needs. Kalam sells collected tamarind seeds during wartime. He distinguishes this from his first wages for helping Samsuddin collect newspaper bundles when trains no longer stopped at the station.

### Compare two responses to prejudice

A new teacher separates Kalam from Ramanadha Sastry because the boys belong to different religious communities. Ramanadha’s father, Pakshi Lakshmana Sastry, challenges the teacher. In another episode, Sivasubramania Iyer serves Kalam food when his wife refuses. On the next visit she serves him herself. The first incident shows an explicit challenge to discrimination; the second also shows the effect of a repeated practical example.

### Explain the departure

Kalam wishes to study in Ramanathapuram. His father uses the image of a young seagull leaving its nest to explain why children need room to grow. The image suggests affection can coexist with independence.

**Model answer** — Iyer’s decision to serve Kalam himself challenges a social barrier through action. His wife’s welcome on the next visit shows a change in her conduct.""",
        "revision": """- Rameswaram → secure home, modest comforts.
- Seeds sold → earlier earnings; newspaper bundles → first wages.
- Classroom → teacher separates friends; Lakshmana Sastry challenges him.
- Meal → Iyer serves Kalam; his wife serves him on the next visit.
- Seagull → father’s image for independence through study.""",
        "recall": """1. Were the newspaper wages Kalam’s first earnings? He had already earned money selling tamarind seeds.
2. Who challenged the teacher’s seating decision? Pakshi Lakshmana Sastry.
3. What does the seagull image suggest? Growing children need opportunities to become independent.""",
    },
    "reach-for-the-top": {
        "reference": "NCERT Beehive, Reach for the Top, Parts I–II",
        "url": "https://www.ncert.nic.in/textbook/pdf/iebe107.pdf",
        "academic": """### Trace Santosh’s decisions

Santosh challenges expectations about girls’ schooling. In Delhi she watches climbers in the Aravalli Hills, joins them and later saves for training at the Nehru Institute of Mountaineering. The sequence connects curiosity with a deliberate training decision.

### Use the complete teamwork evidence

During the 1992 Everest mission, Santosh cared for a climber at the South Col but could not save him. She shared oxygen with Mohan Singh and helped save him. The two outcomes distinguish her effort from the result. Within twelve months she joined an Indo-Nepalese women’s expedition and climbed Everest again.

### Scope and comparison

The school’s preparatory portion specifies Santosh Yadav. Maria Sharapova’s account is additional reading. Maria trained in the United States while separated from her mother and faced mistreatment from older trainees. Compare the athletes through specific choices and support rather than treating suffering as a prerequisite for success.

**Model answer** — Santosh shows concern for teammates by caring for a dying climber and sharing oxygen with Mohan Singh. One attempt was unsuccessful, while the other helped save a life.""",
        "revision": """- Santosh → challenges schooling restrictions.
- Aravalli → joins climbers; Uttarkashi → formal training.
- 1992 → cares for a climber; shares oxygen with Mohan Singh.
- Within twelve months → second Everest ascent.
- Preparatory scope → Santosh; Maria is additional textbook reading.""",
        "recall": """1. How did Santosh begin climbing? She encountered climbers in the Aravalli Hills and joined them.
2. What shows concern for teammates? She cared for one climber and shared oxygen with Mohan Singh.
3. Was every rescue successful? No. The climber she cared for at the South Col died.""",
    },
}
ledger = []
for slug, info in DATA.items():
    for tier in ("academic", "revision", "recall"):
        rid = f"grade-9-english-{slug}-reviewed-grid-{tier}"
        path = ROOT / "content/chapters" / f"{rid}.md"
        text = path.read_text()
        if MARK in text:
            text = text.split("\n" + MARK, 1)[0].rstrip() + "\n\n## Source references" + text.split("\n## Source references", 1)[1]
        text = text.replace("The chapter mentions the 1921 Nobel Prize. Einstein and his colleagues feared Nazi Germany might develop an atomic bomb.", "Einstein and his colleagues feared Nazi Germany might develop an atomic bomb.")
        text = text.replace("## Source references", f"{MARK}\n\n{info[tier]}\n\n## Source references", 1)
        path.write_text(text)
        edition = ROOT / "content/editions" / f"grade-9-english-{slug}-reviewed" / f"{tier}.md"
        edition.write_text(text.split("---", 2)[2].lstrip())
        ledger.append({"resourceId": rid, "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
                       "academicStatus": "partial-source-review", "sourceEvidence": [info["url"], BOOK], "reference": info["reference"],
                       "scope": "Selected narrative details, chronology and evidence-based interpretation; original practice added.",
                       "limits": "Selected claims only. School-specific edition and all textbook exercises not independently verified."})
(ROOT / "docs/qa/academic-excellence/beehive-prose-close-reading-ledger.json").write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")
print(f"Updated {len(ledger)} resources")
