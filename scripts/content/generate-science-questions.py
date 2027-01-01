#!/usr/bin/env python3
"""Build the science practice bank from the reviewed lesson inventory."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[2]
rows=json.loads((root/'scripts/content/science-lessons.json').read_text())
choices={
'cell':('What controls movement across a cell boundary?','Plasma membrane',['Nucleus','Ribosome','Golgi apparatus']),
'tissues':('Which tissue transports water in a plant?','Xylem',['Phloem','Nervous tissue','Epithelium']),
'reproduction':('What forms when two gametes fuse?','Zygote',['Spore','Bud','Pollen grain']),
'classification':('Which plants have seeds enclosed in fruits?','Angiosperms',['Gymnosperms','Bryophytes','Pteridophytes']),
'atoms-molecules':('How many moles are in 36 g of water of molar mass 18 g/mol?','2 mol',['0.5 mol','18 mol','648 mol']),
'atom':('How many neutrons does an atom with A = 35 and Z = 17 have?','18',['17','35','52']),
'mixtures':('A mixture contains iron filings and dry sand. Which property allows the iron to be removed with a magnet?','Magnetism',['Boiling point','Solubility in water','Particle size']),
'motion':('A body accelerates from rest at 2 m/s² for 3 s. What is its final velocity?','6 m/s',['1.5 m/s','9 m/s','12 m/s']),
'force':('A net force of 12 N acts on a 4 kg trolley. Find its acceleration.','3 m/s²',['48 m/s²','8 m/s²','0.33 m/s²']),
'work-energy':('A machine lifts a 200 N load by 2 m. What is the useful work?','400 J',['100 J','202 J','80 J']),
'sound':('A wave has frequency 200 Hz and wavelength 1.7 m. Find its speed.','340 m/s',['118 m/s','201.7 m/s','34 m/s'])
}
explanations=json.loads((root/'scripts/content/science-mcq-explanations.json').read_text())
out=[]
for i,(slug,title,subject,source,labels,sections,qa) in enumerate(rows):
 chapter='grade-9-'+subject.lower()+'-'+slug+'-reviewed-grid-academic'
 q,a,wrong=choices[slug]; opts=[a]+wrong; offset=i%4;opts=opts[offset:]+opts[:offset]
 out.append(dict(id='grid-science-'+slug+'-mcq',subject=subject,topic=title,chapter=chapter,difficulty='Standard',prompt=q,options=opts,answer=a,explanation=explanations[slug],type='MCQ'))
 out.append(dict(id='grid-science-'+slug+'-written',subject=subject,topic=title,chapter=chapter,difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=[qa[1], 'Connect the explanation to the concept asked in the question.']))
# Source-reviewed questions take precedence over the initial template.
overrides=json.loads((root/'scripts/content/science-question-overrides.json').read_text())
out=[overrides.get(q['id'],q) for q in out]
(root/'lib/science-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const scienceQuestions: PracticeQuestion[] = '+json.dumps(out,ensure_ascii=False,indent=2)+';\n')
