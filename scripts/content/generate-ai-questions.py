#!/usr/bin/env python3
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/ai-lessons.json').read_text())
choices={
'communication':('What closes the communication loop?','Feedback',['A louder voice','A longer message','A new device']),
'project':('Which step identifies stakeholders and the problem?','Problem scoping',['Deployment','Evaluation','Model training']),
'data':('Which display best compares categories?','Bar chart',['Histogram of intervals','Unlabelled line chart','A paragraph without values']),
'math':('What is the median of 1, 2, 4, 5?','3',['2','4','12']),
'generative':('Which claim about generated content is accurate?','It can be plausible and incorrect',['It is always factual','It needs no review','It cannot reflect bias']),
'python':('What does input() return in Python 3?','A string',['An integer in every case','A Boolean','A list']),
'self-management':('Which goal is measurable?','Solve ten questions by Friday',['Study much more someday','Become perfect','Try harder']),
'ict':('What helps prevent accidental disclosure in a shared folder?','Reviewing access permissions',['Sharing the password','Disabling updates','Opening every attachment']),
'entrepreneurship':('Revenue is ₹500 and costs are ₹350. What is profit?','₹150',['₹850','₹350','₹50']),
'green':('Why record energy use before an intervention?','To establish a baseline',['To avoid measuring later','To guarantee a saving','To replace all comparisons'])
}
out=[]
for i,(slug,title,source,labels,sections,qa) in enumerate(rows):
 ch='grade-9-ai-'+slug+'-reviewed-grid-academic'
 q,a,wrong=choices[slug]; opts=[a]+wrong;n=i%4;opts=opts[n:]+opts[:n]
 out.append(dict(id='grid-ai-'+slug+'-mcq',subject='Artificial Intelligence',topic=title,chapter=ch,difficulty='Standard',prompt=q,options=opts,answer=a,explanation=qa[1],type='MCQ'))
 out.append(dict(id='grid-ai-'+slug+'-written',subject='Artificial Intelligence',topic=title,chapter=ch,difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=[qa[1],'Explain the connection to the question using the unit’s terminology.']))
(ROOT/'lib/ai-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const aiQuestions: PracticeQuestion[] = '+json.dumps(out,ensure_ascii=False,indent=2)+';\n')
