"""Apply source-checked Beehive prose study supplements to the reviewed editions."""
from pathlib import Path
import hashlib
import json

ROOT = Path(__file__).resolve().parents[2]
CHAPTERS = ROOT / "content/chapters"
MARKER = "## Additional source-checked study"
URL = "https://talktomeindia.org/wp-content/uploads/2020/05/NCERT-Class-IX-English-Textbook-Beehive.pdf"
DATA = {
    "sound-of-music": {
        "academic": """### Evelyn’s path

Her mother first noticed a hearing difficulty when Evelyn was eight. By eleven, a specialist found severe impairment linked to gradual nerve damage. Ron Forbes tuned two drums to different notes and encouraged her to sense their vibrations. She felt the higher and lower sounds in different parts of her body.

At seventeen she entered the Royal Academy of Music in London. Her three-year course led to major awards, and she moved from orchestral work towards solo performance. On a wooden platform she removed her shoes to feel vibrations through her feet. Her free concerts in prisons and hospitals and classes for young musicians show how she shared music.

### Bismillah’s path

The chapter recounts the traditional story of a barber improving the pungi and playing the new instrument in the Shah’s chambers. The shehnai became associated with auspicious occasions. Bismillah learned from his uncle Ali Bux in Benares and practised near temples and the Ganga.

All India Radio in Lucknow gave him a major opportunity in 1938. He played Raag Kafi from the Red Fort on 15 August 1947. International performances and the Bharat Ratna in 2001 mark his recognition. His reluctance to settle in the USA shows how deeply he valued Benares and the Ganga.

### Compare the biographies

Evelyn’s training shows how a musician can develop a distinctive way to sense sound. Bismillah’s career shows how an artist can bring a traditional instrument to wider audiences. Both sustained disciplined practice; their achievements should be explained through specific actions rather than a general claim about talent.""",
        "revision": """### Evidence to recall

- **Evelyn** — Hearing difficulty noticed at eight; Forbes uses two differently tuned drums. At seventeen she enters the Royal Academy.
- **Practice** — Vibrations reach her fingertips through sticks and her legs through a wooden platform.
- **Bismillah** — Learns from Ali Bux, practises in Benares, performs on All India Radio from 1938.
- **Recognition** — Red Fort performance in 1947; Bharat Ratna in 2001.
- **Compare** — Distinct instruments and challenges, sustained practice in both lives.""",
        "recall": """### Retrieval cues

- Forbes → tuned drums → bodily vibration.
- Royal Academy → solo percussion → teaching.
- Ali Bux → shehnai → Benares.
- Radio 1938 → Red Fort 1947 → Bharat Ratna 2001.
- Compare their practice and contributions."""
    },
    "truly-beautiful-mind": {
        "academic": """### Schooling and independence

Einstein’s mother worried about his unusual appearance, and he spoke late. The account describes a childhood interest in mechanical toys and violin lessons begun at six. He earned good marks in Munich but disliked strict regimentation. At fifteen he left the school and later continued his education in Switzerland.

### Work and discovery

At Zurich he met Mileva Maric, whom he saw as an intellectual ally. In 1902 he became a technical expert at the patent office in Bern. His desk drawer held ideas for theoretical physics. The chapter connects the 1905 papers with special relativity and mass–energy equivalence, E = mc². The Nobel citation associates his prize with the photoelectric effect, a detail supplied here as additional context. General relativity offered a new account of gravity; observations during the 1919 eclipse supported its prediction about light bending.

### Public responsibility

After leaving Germany in 1933, Einstein joined a warning to President Roosevelt in 1939 about the danger of Nazi Germany developing atomic weapons. The destruction at Hiroshima and Nagasaki deeply shook him. He later advocated peace and international cooperation.

### Interpret the title

A strong response pairs intellectual originality with a specific act of public concern. The title asks readers to consider both scientific achievement and the responsibilities of a world citizen.""",
        "revision": """### Evidence to recall

- **School** — Good marks in Munich, disliked regimentation, left at fifteen.
- **Work** — Patent office in Bern, 1902; major papers in 1905.
- **Physics** — Special relativity and E = mc²; Nobel recognition associated with the photoelectric effect.
- **Gravity** — General relativity and the 1919 eclipse observations.
- **Responsibility** — 1939 warning to Roosevelt; later peace advocacy.
- **Title** — Scientific originality joined with humanitarian concern.""",
        "recall": """### Retrieval cues

- Munich → strict school → Switzerland.
- Zurich → Mileva → Bern patent office.
- 1905 → special relativity and mass–energy.
- Nobel → photoelectric effect.
- 1939 warning → later peace advocacy.
- Title → intellect and public responsibility."""
    },
    "my-childhood": {
        "academic": """### Home, work and friendship

Kalam describes a modest but emotionally secure home in Rameswaram. He associates his father with honesty and self-discipline and his mother with kindness and faith in goodness. His close friends Ramanadha Sastry, Aravindan and Sivaprakasan came from Hindu Brahmin families. His household heard stories from both the Ramayana and the Prophet’s life.

During the Second World War he sold collected tamarind seeds. When trains stopped halting at Rameswaram station, he helped his cousin Samsuddin catch newspaper bundles thrown from the moving train. This work brought his first wages.

### Two encounters with prejudice

A new teacher sent Kalam to the back bench because he had been sitting beside Ramanadha, a Hindu priest’s son. Pakshi Lakshmana Sastry challenged the teacher’s conduct; the teacher regretted it. Later, science teacher Sivasubramania Iyer served Kalam a meal when his wife initially refused. On the next visit she served Kalam herself. The incidents show different ways to confront a social barrier.

### Leaving to study

Kalam wanted to study at the district headquarters in Ramanathapuram. His father supported the decision despite the pain of separation. His image of the young seagull leaving its nest helps explain why growing independence matters to the family.

### Evidence-based response

To explain the chapter’s idea of equality, contrast the teacher’s seating instruction with Iyer’s decision to share a meal. Include what changed in each case and avoid presenting the whole community as uniformly prejudiced.""",
        "revision": """### Evidence to recall

- **Family** — Father’s honesty and discipline; mother’s kindness.
- **Work** — Tamarind seeds, then newspaper bundles with Samsuddin.
- **Classroom** — New teacher separates Kalam and Ramanadha; Lakshmana Sastry intervenes.
- **Meal** — Iyer serves Kalam; his wife serves him on the next visit.
- **Departure** — Father supports study in Ramanathapuram and uses the seagull image.""",
        "recall": """### Retrieval cues

- Rameswaram → secure home, friends across religious groups.
- Samsuddin → newspaper bundles → first wages.
- Lakshmana Sastry → challenges classroom prejudice.
- Iyer → shared meal → wife changes her conduct.
- Father → seagull → independence through study."""
    },
    "reach-for-the-top": {
        "academic": """### Santosh Yadav, the prescribed account

Santosh grew up in Joniyawas in Haryana as the sixth child, with five older brothers. Her grandmother welcomed the prospect of a daughter. Santosh challenged expectations about girls’ education and insisted on going to school.

From her hostel she saw climbers in the Aravalli Hills. She joined them, saved money and enrolled at the Nehru Institute of Mountaineering in Uttarkashi. In 1992 she climbed Everest at about twenty. She shared oxygen with Mohan Singh, helping save him. Within twelve months she joined an Indo-Nepalese Women’s Expedition and climbed Everest again. The chapter also describes her environmental concern and the Padma Shri.

### Additional reading, Maria Sharapova

Maria went to the United States with her father for tennis training before she turned ten. Visa restrictions kept her mother in Siberia for two years. Older trainees mistreated her, and she describes becoming determined to continue. She won the Wimbledon women’s singles title in 2004 and reached world number one in 2005. The school portion names Santosh; treat Maria as additional textbook reading.

### Compare with evidence

Santosh’s choices about education and mountaineering show independence. Her oxygen-sharing illustrates responsibility for teammates. Maria’s account highlights separation and the pressures of training. Compare their actions without implying that hardship alone guarantees success.""",
        "revision": """### Evidence to recall

- **Santosh** — Joniyawas; resists restrictions on education.
- **Training** — Aravalli climbers inspire her; saves for Uttarkashi training.
- **Everest** — 1992 ascent; shares oxygen with Mohan Singh; later climbs again.
- **Recognition** — Padma Shri; environmental work.
- **Additional reading** — Maria trains in the USA, separated from her mother; Wimbledon 2004, number one in 2005.""",
        "recall": """### Retrieval cues

- Santosh → education → Aravalli → Uttarkashi.
- Everest twice → teamwork → Mohan Singh.
- Padma Shri → environmental concern.
- Maria, additional → visa separation → tennis training.
- Wimbledon 2004 → number one 2005."""
    }
}

ledger_path = ROOT / "docs/qa/academic-excellence/languages-ledger.json"
ledger = json.loads(ledger_path.read_text())
by_id = {row["resourceId"]: row for row in ledger}
for slug, tiers in DATA.items():
    for tier, supplement in tiers.items():
        rid = f"grade-9-english-{slug}-reviewed-grid-{tier}"
        path = CHAPTERS / f"{rid}.md"
        text = path.read_text()
        if MARKER in text:
            start = text.index(MARKER)
            end = text.index("## Source references", start)
            text = text[:start] + text[end:]
        text = text.replace("## Source references", f"{MARKER}\n\n{supplement}\n\n## Source references", 1)
        path.write_text(text)
        row = by_id[rid]
        row["sha256"] = hashlib.sha256(path.read_bytes()).hexdigest()
        row["academicReview"] = "partial"
        row["syllabusCoverage"] = "partial"
        row["sourceEvidence"] = [{
            "reference": f"NCERT Beehive, Class IX, {slug}, textbook chapter",
            "url": URL,
            "scope": "Compared named people, sequence, dates, key incidents and interpretations with the chapter; school portions specify Santosh Yadav. Full exercise coverage remains open."
        }]
ledger_path.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")
