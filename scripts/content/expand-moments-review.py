"""Apply independently checked Moments study supplements to reviewed editions.

Source text is paraphrased for study. Run from any working directory.
"""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
CHAPTERS = ROOT / "content/chapters"
DATA = {
    "adventures-of-toto": {
        "academic": """## Narrative evidence and interpretation

Grandfather pays five rupees to the tonga-driver. Toto tears the wallpaper and the narrator’s blazer while hidden from Grandmother. The family’s attempt to conceal a new animal makes the early damage especially comic. Toto later bothers the other animals, including Nana the donkey.

On the trip to Saharanpur to collect his pension, Grandfather carries Toto in a canvas kit-bag. The ticket collector charges three rupees by classifying him as a dog, then charges nothing for the tortoise because it is not a dog. The contrast exposes the absurdity of the rule as applied.

Toto copies the narrator’s bathing habits and nearly boils himself in a kettle. At lunch he steals the pulao, eats in the jackfruit tree and breaks the dish. The family cannot afford repeated losses. Selling him back for three rupees leaves Grandfather with a loss of two rupees on the purchase alone.

### Evidence-based response

The narrator balances affection with criticism. Toto’s lively intelligence makes him entertaining, yet the torn clothes and broken dishes make him unsuitable as a long-term pet for this household. The return to the same seller gives the story a circular ending.""",
        "revision": """## Evidence and interpretation

- **Purchase** — Five rupees; the tonga-driver had kept Toto tied to a feeding trough.
- **Damage** — Wallpaper and blazer are torn; Toto later takes the pulao and breaks the dish.
- **Railway** — Saharanpur pension trip; the collector charges three rupees as for a dog but admits the tortoise free.
- **Bath** — Toto imitates the narrator and nearly boils in the kettle.
- **Ending** — Sold back for three rupees. Repeated damage is unaffordable for the family.
- **Technique** — The rule about dogs and the reversal of the purchase create humour.""",
        "recall": """## Recall the evidence

- Five rupees to buy, three to sell back.
- Canvas kit-bag, dog fare, free tortoise.
- Bath imitation, kettle danger, stolen pulao.
- Circular ending, affection mixed with practical limits."""
    },
    "happy-prince": {
        "academic": """## Evidence across the gifts

The statue’s position lets the Prince see suffering that he did not encounter during his sheltered life in the palace. The swallow initially intends to join his friends in Egypt. He first stays to deliver the ruby from the sword hilt to the seamstress whose son is ill.

The first sapphire goes to the young playwright who is too cold and hungry to finish his work. The second goes to a matchgirl whose matches have fallen into the gutter. Once the Prince is blind, the swallow decides to remain and describes the city to him. At the Prince’s request, the bird removes the gold covering and distributes it among the poor.

The swallow dies in the cold. The Prince’s lead heart breaks, and the statue is taken down. The authorities discard the heart, but God asks an angel to bring the two most precious things in the city. The angel brings the lead heart and the dead bird.

### Evidence-based response

The contrast between the authorities’ concern for appearance and the divine judgement changes the meaning of preciousness. The jewels and gold have served people, while the heart and the bird represent compassion and sacrifice. The swallow’s choice develops through repeated delays of his journey.""",
        "revision": """## Evidence and interpretation

- **Ruby** — Seamstress with an ill son.
- **First sapphire** — Cold, hungry young playwright.
- **Second sapphire** — Matchgirl whose matches are spoiled.
- **Gold** — Distributed among the poor after the Prince becomes blind.
- **Ending** — The swallow dies; the lead heart breaks. The angel brings both to God.
- **Contrast** — The officials value decoration; the ending values compassion.""",
        "recall": """## Recall the evidence

- Ruby → seamstress and sick son.
- Sapphires → playwright, matchgirl.
- Gold → the poor.
- Egypt postponed; swallow stays.
- Lead heart and dead bird → the two precious things."""
    },
    "last-leaf": {
        "academic": """## Clues and narrative structure

Sue and Johnsy share a third-storey flat. During her pneumonia, Johnsy counts the falling leaves on the ivy opposite their window and believes she will die when the last one falls. Sue tries to draw her attention to work and care, while the doctor is concerned about her outlook.

After the storm a leaf appears to remain on the wall. A further storm does not dislodge it. Johnsy begins to question her fatalistic belief, asks for food and shows renewed interest in her surroundings. Her recovery also involves medical care. The story’s depiction of hope should not be read as a claim that willpower alone cures pneumonia.

Behrman, a sixty-year-old painter, has long dreamed of a masterpiece. The ladder, lantern, brushes and green and yellow paint reveal how he painted the leaf during the storm. He develops pneumonia and dies. Sue reveals the truth after his death.

### Evidence-based response

The delayed revelation makes the apparent leaf both a work of art and an act of care. Behrman’s masterpiece matters because its convincing appearance helps Johnsy regain hope. The reader can reinterpret the leaf’s endurance once its origin is known.""",
        "revision": """## Evidence and interpretation

- **Belief** — Johnsy links her survival to the last falling ivy leaf.
- **Support** — Sue cares for her; the doctor attends her.
- **Storm** — The painted leaf appears to survive repeated wind and rain.
- **Clues** — Ladder, lantern, brushes, green and yellow paint.
- **Masterpiece** — Behrman dies of pneumonia after painting the leaf; his art helps restore hope.
- **Technique** — The final revelation changes the meaning of earlier scenes.""",
        "recall": """## Recall the evidence

- Johnsy counts leaves; Sue supports her.
- Behrman paints the leaf in the storm.
- Ladder, lantern, brushes and paint reveal the truth.
- Behrman dies; Johnsy regains hope.
- Hope supports recovery alongside medical care."""
    },
    "beggar": {
        "academic": """## Evidence across the turning point

Lushkoff first tells Sergei that he was a village schoolteacher. Sergei recognises him from an earlier appeal in which he claimed to be an expelled student. Lushkoff admits he formerly sang in a Russian choir and lost his place through drunkenness.

Sergei offers wood-chopping work. Olga initially scolds Lushkoff, but she does the chopping herself. Sergei later finds other tasks for him and offers an introduction for copying work after asking whether he can write. His support creates opportunities, while Olga’s tears and deeds are the help Lushkoff identifies as decisive.

Two years later, Sergei meets him at a theatre ticket window. Lushkoff is a notary earning thirty-five roubles a month. He acknowledges Sergei’s kindness and gives Olga the central credit for his change.

### Evidence-based response

Sergei initially believes his stern advice has transformed Lushkoff. The final conversation complicates that judgement. Olga’s compassion, expressed through both words and labour, makes a deeper impression. Lushkoff also acts on the opportunities available to him.""",
        "revision": """## Evidence and interpretation

- **False stories** — Teacher and expelled student; the truth is former choir singer.
- **Work** — Sergei offers wood chopping, later other tasks and a copying introduction.
- **Olga** — Scolds, weeps and does the chopping herself.
- **Meeting** — Two years later, Lushkoff is a notary earning thirty-five roubles monthly.
- **Contrast** — Sergei expects credit for advice; Lushkoff identifies Olga’s deeds as decisive.""",
        "recall": """## Recall the evidence

- Teacher and student stories are false.
- Former choir singer, dismissed for drunkenness.
- Sergei offers work and a copying introduction.
- Olga does the chopping and shows compassion.
- Two years later, notary, thirty-five roubles monthly."""
    }
}

SOURCE = {
    "adventures-of-toto": "https://files.supercop.in/ncert-books/2025/class9/iemo102.pdf",
    "happy-prince": "https://files.supercop.in/ncert-books/2025/class9/iemo105.pdf",
    "last-leaf": "https://files.supercop.in/ncert-books/2025/class9/iemo107.pdf",
    "beggar": "https://files.supercop.in/ncert-books/2025/class9/iemo109.pdf",
}
MARKER = "## Additional source-checked study"
ledger_path = ROOT / "docs/qa/academic-excellence/languages-ledger.json"
ledger = json.loads(ledger_path.read_text())
by_id = {r["resourceId"]: r for r in ledger}
for slug, tiers in DATA.items():
    for tier, supplement in tiers.items():
        rid = f"grade-9-english-{slug}-reviewed-grid-{tier}"
        path = CHAPTERS / f"{rid}.md"
        text = path.read_text()
        if MARKER in text:
            start = text.index(MARKER)
            end = text.index("## Source references", start)
            text = text[:start] + text[end:]
        anchor = "## Source references"
        text = text.replace(anchor, f"{MARKER}\n\n{supplement}\n\n{anchor}", 1)
        path.write_text(text)
        row = by_id.get(rid)
        if row is not None:
            row["sha256"] = hashlib.sha256(path.read_bytes()).hexdigest()
            row["academicReview"] = "partial"
            row["syllabusCoverage"] = "partial"
            row["sourceEvidence"] = [{
                "reference": f"NCERT Moments, Class IX, {slug}, reprint 2025–26",
                "url": SOURCE[slug],
                "scope": "Checked narrative sequence, named characters, significant objects, ending and evidence-based interpretation against the textbook. Supplement adds specific events; full textbook exercise coverage remains open."
            }]
        else:
            raise ValueError(f"Missing ledger row {rid}")
ledger_path.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")
