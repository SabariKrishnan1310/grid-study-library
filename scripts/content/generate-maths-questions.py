#!/usr/bin/env python3
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/maths-lessons.json').read_text())
mcq={
'number-systems':('Which number is irrational?','√2',['√9','0.5','−3']),
'polynomials':('If p(x) = x² − 5x + 6, what is p(2)?','0',['2','4','6']),
'triangles':('Which congruence test uses two sides and the included angle?','SAS',['SSA','AAA','SSS']),
'quadrilaterals':('Adjacent angles of a parallelogram are x and 2x. Find x.','60°',['45°','90°','120°']),
'surface-area-volume':('A cylinder has r = 3 cm and h = 5 cm. Find its volume.','45π cm³',['30π cm³','48π cm³','15π cm³']),
'coordinates':('Which quadrant contains (−3, 2)?','II',['I','III','IV']),
'circles':('A radius of 5 cm is perpendicular to a chord at a distance of 3 cm from the centre. Find the chord length.','8 cm',['4 cm','6 cm','10 cm']),
'probability':('A fair die is rolled. Find P(result greater than 4).','1/3',['1/6','1/2','2/3']),
'sequences':('Find the tenth term of 4, 7, 10, 13, …','31',['30','34','27']),
'propositions':('What is the converse of “If n is divisible by 4, then n is even”?','If n is even, then n is divisible by 4',['If n is odd, then n is divisible by 4','If n is divisible by 4, then n is odd','If n is not even, then n is not divisible by 4']),
'data':('Find the mean of 2, 3, 3, 8.','4',['3','6','8']),
'two-variables':('Which point satisfies 2x + y = 6?','(1, 4)',['(1, 3)','(2, 3)','(3, 2)']),
'perimeter-area':('Find the area of a triangle with base 8 cm and height 5 cm.','20 cm²',['40 cm²','26 cm²','13 cm²'])
}
explanations=json.loads((ROOT/'scripts/content/maths-mcq-explanations.json').read_text())
out=[]
for i,(slug,title,source,kind,labels,sections,qa) in enumerate(rows):
 chapter='grade-9-maths-'+slug+'-reviewed-grid-academic'
 q,a,wrong=mcq[slug]; opts=[a]+wrong; n=i%4;opts=opts[n:]+opts[:n]
 answer=next((b for h,b in sections if h=='Worked example'),qa[1])
 out.append(dict(id='grid-maths-'+slug+'-mcq',subject='Mathematics',topic=title,chapter=chapter,difficulty='Standard',prompt=q,options=opts,answer=a,explanation=explanations[slug],type='MCQ'))
 out.append(dict(id='grid-maths-'+slug+'-written',subject='Mathematics',topic=title,chapter=chapter,difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=[qa[1],'Show the relevant rule or reasoning and check the result.']))
reviewed=json.loads((ROOT/'scripts/content/maths-probability-questions.json').read_text())
out=[reviewed.get(q['id'],q) for q in out]
new_book=json.loads((ROOT/'scripts/content/maths-new-book-question-overrides.json').read_text())
out=[new_book.get(q['id'],q) for q in out]
out.extend(q for ident,q in reviewed.items() if ident not in {item['id'] for item in out})
(ROOT/'lib/maths-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const mathsQuestions: PracticeQuestion[] = '+json.dumps(out,ensure_ascii=False,indent=2)+';\n')
