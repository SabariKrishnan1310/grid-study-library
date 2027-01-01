#!/usr/bin/env python3
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/ai-lessons.json').read_text())
choices={
'communication':('What closes the communication loop?','Feedback',['A louder voice','A longer message','A new device']),
'project':('Which step identifies stakeholders and the problem?','Problem scoping',['Deployment','Evaluation','Model training']),
'data':('Which display best compares categories?','Bar chart',['Histogram of intervals','Unlabelled line chart','A paragraph without values']),
'math':('A bag contains one red, two blue and one green marble. If every marble is equally likely to be drawn, what is P(blue)?','1/2',['1/3','1/4','3/4']),
'generative':('In a GAN, which part learns to distinguish generated samples from training samples?','Discriminator',['Generator','Prompt','Output file']),
'python':('What does input() return in Python 3?','A string',['An integer in every case','A Boolean','A list']),
'self-management':('Which goal is measurable?','Solve ten questions by Friday',['Study much more someday','Become perfect','Try harder']),
'ict':('What helps prevent accidental disclosure in a shared folder?','Reviewing access permissions',['Sharing the password','Disabling updates','Opening every attachment']),
'entrepreneurship':('Revenue is ₹500 and costs are ₹350. What is profit?','₹150',['₹850','₹350','₹50']),
'green':('Why record energy use before an intervention?','To establish a baseline',['To avoid measuring later','To guarantee a saving','To replace all comparisons'])
}
mcq_explanations={'grid-ai-project-mcq': 'Problem scoping identifies the problem, affected stakeholders and goals.', 'grid-ai-data-mcq': 'A bar chart compares values across discrete categories.', 'grid-ai-generative-mcq': 'A generative model can produce fluent but inaccurate information. Checking the answer against reliable material helps catch errors.', 'grid-ai-python-mcq': 'input() returns the entered text as a string. Convert it with int() when an integer is needed.', 'grid-ai-self-management-mcq': 'It includes a result that can be checked, such as completing ten questions and reviewing the errors.', 'grid-ai-ict-mcq': 'Permissions determine who can view or edit a file. Checking them reduces accidental disclosure or unwanted changes.', 'grid-ai-entrepreneurship-mcq': 'Subtract total relevant costs from revenue. A negative result indicates a loss.', 'grid-ai-green-mcq': 'A baseline makes it possible to assess whether the change reduced resource use. Comparable conditions help interpret the result.', 'grid-ai-communication-mcq': 'Feedback helps the sender check whether the receiver understood the message and allows clarification.'}
out=[]
for i,(slug,title,source,labels,sections,qa) in enumerate(rows):
 ch='grade-9-ai-'+slug+'-reviewed-grid-academic'
 if slug == 'math':
  qa=('For 5, 10, 10, 15, 20 minutes, find the mean and median. Explain what happens if 20 is replaced by 70.', 'The mean is 60/5 = 12 minutes and the median is 10 minutes. Replacing 20 with 70 gives a mean of 110/5 = 22 minutes; the median remains 10 minutes.')
 if slug == 'generative':
  qa=('A photograph shared online appears to show a school event. Explain two checks before sharing it as evidence.', 'Check the image source and seek independent corroboration. A realistic image can be generated, so appearance alone cannot establish that the event happened.')
 if slug == 'python':
  qa=('Trace a loop starting with total = 0. For each n in range(1, 5), add n to total only when n % 2 == 0. What does print(total) show after the loop?', 'The range supplies 1, 2, 3 and 4. Only 2 and 4 are even, so total changes from 0 to 2 to 6. The program prints 6.')
 q,a,wrong=choices[slug]; opts=[a]+wrong;n=i%4;opts=opts[n:]+opts[:n]
 out.append(dict(id='grid-ai-'+slug+'-mcq',subject='Artificial Intelligence',topic=title,chapter=ch,difficulty='Standard',prompt=q,options=opts,answer=a,explanation=('Two of the four equally likely marbles are blue, so P(blue) = 2/4 = 1/2. The colours are not equally likely.' if slug == 'math' else 'The discriminator learns to distinguish generated samples from training samples. The generator produces samples.' if slug == 'generative' else mcq_explanations['grid-ai-'+slug+'-mcq']),type='MCQ'))
 out.append(dict(id='grid-ai-'+slug+'-written',subject='Artificial Intelligence',topic=title,chapter=ch,difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=(['Mean 60/5 = 12 minutes and median 10 minutes.', 'New mean 110/5 = 22 minutes and median 10 minutes.', 'Explain that the extreme value shifts the mean more in this example.'] if slug == 'math' else ['Check the source of the image.', 'Seek independent corroboration of the event.', 'Explain that realistic generated images can be misleading.'] if slug == 'generative' else [qa[1],'Explain the connection to the question using the unit’s terminology.'])))
# Preserve the source-reviewed application questions for these two units.
reviewed=json.loads((ROOT/'scripts/content/ai-project-data-questions.json').read_text())
out=[reviewed.get(q['id'],q) for q in out]
(ROOT/'lib/ai-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const aiQuestions: PracticeQuestion[] = '+json.dumps(out,ensure_ascii=False,indent=2)+';\n')
