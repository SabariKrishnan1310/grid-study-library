#!/usr/bin/env python3
"""Add original close-reading practice to four Moments families."""
from pathlib import Path
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[2]
MARK = "## Close reading and evidence"
DATA = {
    "adventures-of-toto": {
        "chapter": "102", "title": "The Adventures of Toto",
        "academic": """### Follow the narrator’s viewpoint

Grandfather buys Toto for five rupees because he wants to add the monkey to his collection. When Toto tears the wallpaper and the narrator’s blazer, Grandfather admires his cleverness. The narrator’s worry about Grandmother makes the contrast between the adults’ expectations comic.

### Explain the train episode

The narrator cannot go on the journey and hears about it from Grandfather. At Saharanpur the collector treats Toto as a dog and charges three rupees. When Grandfather offers the tortoise for inspection, the collector charges nothing because it is not a dog. The reversal exposes the absurdity of the classification.

### Connect the ending to the opening

Toto’s imitation of bathing and his theft of the pulao show curiosity with costly consequences. Grandfather sells him back to the same driver for three rupees. The circular ending makes the family’s practical limit clear.

**Model response** — Grandfather first delights in Toto’s cleverness, but the damaged clothes and broken dish make keeping him expensive. The return to the seller for less than the purchase price shows how enthusiasm gives way to a practical decision.""",
        "revision": """- Purchase → five rupees, from the tonga-driver.
- Damage → wallpaper and blazer; Grandfather admires Toto’s cleverness.
- Train → monkey charged as a dog; tortoise free because it is not a dog.
- Ending → broken dish, return for three rupees, circular structure.""",
        "recall": """1. Did the narrator witness the train journey? No. Grandfather later tells him about it.
2. Why is the tortoise exchange funny? The collector’s rule charges for the supposed dog but exempts the tortoise.
3. How much did Grandfather lose on the purchase and resale alone? Two rupees.""",
    },
    "happy-prince": {
        "chapter": "105", "title": "The Happy Prince",
        "academic": """### Read the change in perspective

The Prince explains that he lived in a palace where he did not see sorrow. As a statue above the city he can see its poverty. The contrast between his sheltered life and his elevated position explains why he now weeps.

### Trace the gifts

The ruby goes to the seamstress whose sick child wants oranges. One sapphire goes to the struggling playwright and the other to the matchgirl. Once blind, the Prince asks the swallow to take the gold from the statue and distribute it to the poor. Each gift answers a particular need.

### Interpret the ending

The swallow stays despite the approaching winter and dies. The Prince’s lead heart breaks. City officials judge the stripped statue by its appearance and remove it, while the divine ending values the heart and the bird. The contrast invites readers to reconsider what counts as precious.

**Model response** — The statue loses its outward splendour as it helps others. The ending values the broken heart and dead swallow, showing that their care and sacrifice matter more than the jewels.""",
        "revision": """- Palace → sheltered life; statue → sees poverty.
- Ruby → seamstress and sick child.
- Sapphires → playwright and matchgirl.
- Gold → poor residents; swallow stays and dies.
- Ending → officials reject the appearance; divine judgement values heart and bird.""",
        "recall": """1. Why did the Prince not know sorrow while alive? His palace sheltered him from it.
2. Why can the Prince not deliver gifts himself? The statue is fixed to its pedestal.
3. What does the ending value? The lead heart and dead swallow represent compassion and sacrifice.""",
    },
    "last-leaf": {
        "chapter": "107", "title": "The Last Leaf",
        "academic": """### Separate belief from evidence

Johnsy counts falling ivy leaves and believes her life will end with the last one. Sue challenges the connection and cares for her while continuing her own work. The doctor is concerned about Johnsy’s outlook as well as her pneumonia.

### Follow the change

The leaf appears to survive successive storms. Johnsy begins to question her earlier wish to die and asks for food. Her renewed interest helps show a change in outlook. The story includes medical treatment, so it does not establish that hope alone cures pneumonia.

### Explain the delayed revelation

Sue finally explains that Behrman painted the leaf. The lantern, ladder, brushes and paint are clues to his work outside in the storm. He develops pneumonia and dies. The reader can now understand how his long-desired masterpiece helped another person.

**Model response** — Behrman’s painting looks like a living leaf and changes Johnsy’s expectation. The final revelation turns an apparent natural event into evidence of an artist’s sacrifice.""",
        "revision": """- Johnsy → pneumonia and a belief tied to falling leaves.
- Sue → care, conversation and medical help.
- Persistent leaf → renewed interest in living.
- Ladder, lantern, brushes and paint → Behrman’s work.
- Ending → masterpiece as a practical act of care.""",
        "recall": """1. What did Johnsy believe about the last leaf? She thought its fall would mark her death.
2. Which details reveal the painting? The ladder, lantern, brushes and green and yellow paint.
3. What does the ending change? It reveals the leaf was painted by Behrman.""",
    },
    "beggar": {
        "chapter": "109", "title": "The Beggar",
        "academic": """### Compare the accounts

Lushkoff initially claims to be a village schoolteacher. Sergei remembers an earlier claim that he was an expelled student. Lushkoff admits that he had sung in a Russian choir and lost his position because of drunkenness. The changing accounts explain Sergei’s distrust.

### Trace the help

Sergei offers wood-chopping work and later an introduction for copying work. Olga scolds Lushkoff, yet does the chopping herself. Her words and labour affect him. At the final meeting he acknowledges Sergei’s kindness and gives Olga the central credit for his change.

### Read the ending

Two years later Lushkoff is a notary earning thirty-five roubles a month. Sergei initially thinks his own advice produced the change. The final conversation reveals a different influence and shows how practical compassion can accompany an opportunity to work.

**Model response** — Sergei offers work and later a route to copying employment. Lushkoff says Olga’s concern and willingness to chop the wood affected him most deeply. Her actions help explain why the turning point means more than the offer alone.""",
        "revision": """- Claims → teacher, then earlier student; truth → former choir singer.
- Sergei → offers work and later copying.
- Olga → scolds, helps and chops the wood.
- Two years later → notary, thirty-five roubles monthly.
- Ending → Lushkoff credits Olga’s compassion.""",
        "recall": """1. Why did Sergei recognise a lie? Lushkoff had told him a different story before.
2. Who actually chopped the wood? Olga.
3. What did Lushkoff become? A notary earning thirty-five roubles a month.""",
    },
}
ledger = []
for slug, info in DATA.items():
    for tier in ("academic", "revision", "recall"):
        rid = f"grade-9-english-{slug}-reviewed-grid-{tier}"
        path = ROOT / "content/chapters" / f"{rid}.md"
        body = path.read_text()
        if MARK in body:
            body = body.split("\n" + MARK, 1)[0].rstrip() + "\n\n## Source references" + body.split("\n## Source references", 1)[1]
        body = body.replace("## Source references", f"{MARK}\n\n{info[tier]}\n\n## Source references", 1)
        source = f"https://www.ncert.nic.in/textbook/pdf/iemo{info['chapter']}.pdf"
        if source not in body:
            body += f"\n- [NCERT Moments · {info['title']}]({source})\n"
        path.write_text(body)
        edition = ROOT / "content/editions" / f"grade-9-english-{slug}-reviewed" / f"{tier}.md"
        edition.write_text(body.split("---", 2)[2].lstrip())
        ledger.append({"resourceId": rid, "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
                       "academicStatus": "partial-source-review", "reference": f"NCERT Moments, Class IX, {info['title']}",
                       "sourceEvidence": [source, f"https://files.supercop.in/ncert-books/2025/class9/iemo{info['chapter']}.pdf"],
                       "scope": "Selected narrative events, character motivations, ending and evidence-based interpretation; linked questions inspected.",
                       "limits": "School edition and complete exercise coverage unconfirmed."})
question_text = (ROOT / "lib/literature-questions.ts").read_text()
question_pattern = re.compile(r'  \{\n    "id": "grid-literature-english-(adventures-of-toto|happy-prince|last-leaf|beggar)-(mcq|written-[12])",.*?\n  \}', re.S)
question_records = {}
for match in question_pattern.finditer(question_text):
    record = json.loads(match.group().strip())
    digest = hashlib.sha256(json.dumps(record, sort_keys=True, ensure_ascii=False).encode()).hexdigest()
    question_records.setdefault(match[1], []).append({"id": record["id"], "sha256": digest})
for row in ledger:
    slug = row["resourceId"][len("grade-9-english-"):].split("-reviewed-grid-")[0]
    row["linkedQuestionEvidence"] = question_records.get(slug, [])
(ROOT / "docs/qa/academic-excellence/moments-close-reading-ledger.json").write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")
print(f"Updated {len(ledger)} resources")
