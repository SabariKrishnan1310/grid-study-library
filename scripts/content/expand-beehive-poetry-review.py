#!/usr/bin/env python3
"""Add original, source-scoped close-reading instruction to Beehive poetry editions."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
MARK = "## Close reading and exam practice"
DATA = {
    "wind": {
        "chapter": "102", "pages": "Wind, opening and Thinking about the Poem",
        "academic": """The speaker begins by asking the wind to come gently and leave vulnerable things intact. The list of shutters, papers and books makes the wind’s effects concrete. Addressing the wind as if it could listen is **personification**.

The speaker then recognises that the wind cannot be controlled by asking. The movement from fragile objects to weak people and structures extends the wind into an image of adversity. The advice to strengthen homes, bodies and hearts makes preparation the practical response.

The contrast between a weak flame extinguished by wind and a strong flame fed by it gives the argument its clearest image. The wind is powerful in both cases, while the flame’s condition changes the result. Read this as an invitation to resilience. It need not imply that people who suffer hardship deserve it.

**Model answer** — The wind is personified when the speaker asks it to behave gently. Its destructive action is also a metaphor for difficulty, and the contrasting flames suggest that preparation can help a person withstand it.""",
        "revision": """- Opening — direct address makes the wind seem capable of listening.
- Turning point — the speaker accepts its power and advises preparation.
- Flame contrast — the same wind extinguishes a weak flame and feeds a strong one.
- Exam link — connect personification to the metaphor of adversity with one concrete example.""",
        "recall": """1. Why does the speaker move from requests to advice? The wind does not obey, so the speaker turns to strengthening what can be strengthened.
2. What does the flame contrast show? Different conditions can produce different responses to the same wind.""",
    },
    "rain-on-the-roof": {
        "chapter": "103", "pages": "Rain on the Roof, poem and discussion",
        "academic": """The speaker rests in a cottage room while rain falls overhead. The dark, humid sky gives way to the comfort of listening from bed. The sound of drops striking the roof becomes an **auditory image** that links the outside scene with an inward response.

The second stanza connects the roof’s sounds with feelings and many recollections. The weaving image suggests memories joining into a pattern, as threads form cloth. In the final stanza one memory comes forward — the speaker’s mother looking lovingly at her sleeping children before leaving them until morning.

The repeated description of rain creates a refrain-like effect. The poem recalls the mother through memory; it does not establish with certainty whether she is still alive. Distinguish that inference from the actual remembered action.

**Model answer** — Rain is more than a setting because its recurring sound awakens recollections. The memory of the mother’s affectionate look gives the sound a personal emotional significance.""",
        "revision": """- Setting — a sheltered speaker listens to rain from bed.
- Sound — repeated roof and rain imagery evokes a gentle rhythm.
- Weaving — recollections join like threads in cloth.
- Memory — the mother watches the children before leaving them to sleep.""",
        "recall": """1. What connects rain to memory? Its repeated sound prompts recollections.
2. What does the weaving image suggest? Separate memories come together into a connected pattern.
3. Does the poem say the mother has died? It recalls her earlier care without stating that.""",
    },
    "legend-northland": {
        "chapter": "105", "pages": "A Legend of the Northland, poem and discussion",
        "academic": """The narrator describes a cold northern region and introduces the story as a legend whose lesson matters even though the narrator doubts its literal truth. This framing is important when discussing the poem’s reliability.

Saint Peter asks a woman baking cakes for food. She repeatedly makes a smaller cake and still judges it too large to give away. The sequence turns an ordinary decision into evidence of her unwillingness to share. Her refusal matters more than the size of any one cake.

Peter changes her into a woodpecker. The transformation preserves a red cap while the rest of her appearance changes, and she must bore into trees for food. The ending links the punishment to the work of obtaining what she refused to share.

The short narrative stanzas, recurring rhythm and memorable ending give the poem the character of a ballad. Its moral interpretation is supported by the repeated refusals and the consequence.

**Model answer** — The woman’s repeated refusals show that she keeps finding reasons to retain the cakes. Her life as a woodpecker makes getting food laborious, reinforcing the legend’s warning against selfishness.""",
        "revision": """- Frame — the narrator presents a doubtful legend with a possible lesson.
- Test — Peter asks for food and the woman refuses even the smallest cake.
- Consequence — she becomes a woodpecker and must bore for food.
- Form — a ballad tells a story in short, rhythmic stanzas.""",
        "recall": """1. Why does the narrator mention doubt? The story is offered as a legend with a lesson.
2. How do the smaller cakes reveal character? Each new refusal exposes the woman’s unwillingness to share.
3. Why is the woodpecker ending significant? It makes the search for food difficult after she refuses to give food.""",
    },
    "on-killing-a-tree": {
        "chapter": "107", "pages": "On Killing a Tree, poem and discussion",
        "academic": """The poem begins with the long time needed for a tree to grow through contact with earth, sunlight, air and water. That timescale makes its later account of destruction especially stark.

A cut trunk may heal and produce new twigs. The poem then shifts to the root, which anchors the tree in the earth. Its description of uprooting and drying the root shows why surface injury alone may not kill the tree. This sequence is a poetic account of resilience, not a universal instruction for every tree species.

Images of bleeding bark and a wounded outer surface give the tree bodily qualities. The matter-of-fact voice and the increasingly violent verbs can make the description disturbing. One defensible reading is that the detached tone exposes the brutality of destruction.

**Model answer** — The bark may heal and fresh growth can emerge if the roots remain alive. By tracing growth and injury in detail, the poem makes the tree’s resilience visible and the destruction unsettling.""",
        "revision": """- Growth — the tree develops slowly with resources from its surroundings.
- Regrowth — a cut can heal and new twigs may rise.
- Root — the poem turns to the underground support for renewed growth.
- Tone — bodily imagery and a detached account make destruction unsettling.""",
        "recall": """1. Why may chopping fail? Living roots can support regrowth.
2. What does the bodily imagery do? It makes damage to the tree feel like injury to a living body.
3. Is the tone merely factual? Explain how the detached wording can also create discomfort.""",
    },
    "road-not-taken": {
        "chapter": "101", "pages": "The Road Not Taken, poem and discussion",
        "academic": """A traveller meets two paths in a wood and must choose one. The speaker studies the visible part of a path, but cannot see its whole course. The journey gives a concrete form to the uncertainty of making a decision.

The second path initially seems to have a stronger claim because of its grass. The speaker then admits the two have been worn about equally and both lie in fresh leaves that morning. This qualification matters when interpreting the later imagined account of having taken the less travelled path.

The speaker leaves the first path for another day, yet doubts returning because one route leads to another. The final stanza imagines a future retelling. Its sigh can suggest several emotional tones, and the poem does not settle whether the difference was good or bad.

The roads function as an **extended metaphor** for life choices. The tension between their initial similarity and the future story suggests that people may give earlier choices a clearer meaning in retrospect.

**Model answer** — The choice is difficult because the paths seem similar and their outcomes are unknown. The future retelling gives the chosen path a distinct identity, though the speaker earlier noticed little difference.""",
        "revision": """- Situation — two paths, one traveller, incomplete knowledge.
- Qualification — the paths are described as worn about equally.
- Consequence — one choice leads to another, making return doubtful.
- Interpretation — the imagined future story may reshape the choice’s meaning.""",
        "recall": """1. Were the paths clearly different? The speaker briefly favours one, then says both were worn about equally.
2. Why is returning doubtful? One route leads to further routes.
3. Does the final sigh prove regret? No. Its emotional meaning is open to interpretation.""",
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
        primary = f"https://www.ncert.nic.in/textbook/pdf/iebe{info['chapter']}.pdf"
        body = body.replace("https://talktomeindia.org/wp-content/uploads/2020/05/NCERT-Class-IX-English-Textbook-Beehive.pdf", primary)
        if primary not in body:
            body += f"\n- [NCERT Beehive · Chapter {int(info['chapter']) - 100}]({primary})\n"
        path.write_text(body)
        edition = ROOT / "content/editions" / f"grade-9-english-{slug}-reviewed" / f"{tier}.md"
        edition.write_text(body.split("---", 2)[2].lstrip())
        ledger.append({"resourceId": rid, "sha256": hashlib.sha256(body.encode()).hexdigest(),
                       "academicStatus": "partial-source-review", "sourceEvidence": [f"https://www.ncert.nic.in/textbook/pdf/iebe{info['chapter']}.pdf"],
                       "sourceReview": info["pages"] + "; " , "limits": "Selected close-reading claims and interpretations checked; no independent full-edition certification. The Road Not Taken appears in the supplied annual portions, and is absent from the preparatory poetry list." if slug == "road-not-taken" else "Selected close-reading claims and interpretations checked; no independent full-edition certification."})
(ROOT / "docs/qa/academic-excellence/beehive-poetry-ledger.json").write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")
print(f"Updated {len(ledger)} resources")
