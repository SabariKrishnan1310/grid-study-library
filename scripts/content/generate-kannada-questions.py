#!/usr/bin/env python3
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/kannada-lessons.json').read_text())
choices={
'jayapura':('ಜಯಪುರದ ಹಿಂದಿನ ರಾಜಧಾನಿ ಯಾವುದು?','ಅಂಬರ್',['ಮೈಸೂರು','ಹಂಪಿ','ಬೆಂಗಳೂರು']),
'prajanishthe':('ಶಾಂತಲೆಯ ತೀರ್ಪಿನಲ್ಲಿ ಯಾರ ದುಡಿಮೆಗೆ ಮಹತ್ವವಿದೆ?','ಪ್ರಜೆಗಳ ದುಡಿಮೆಗೆ',['ವ್ಯಾಪಾರಿಗಳ ದುಡಿಮೆಗೆ','ಸೈನಿಕರ ದುಡಿಮೆಗೆ','ಕವಿಗಳ ದುಡಿಮೆಗೆ']),
'teacher':('ರಾಧಾಕೃಷ್ಣನ್ ಅವರ ಜನ್ಮದಿನವನ್ನು ಹೇಗೆ ಆಚರಿಸುತ್ತಾರೆ?','ಶಿಕ್ಷಕರ ದಿನವಾಗಿ',['ವಿಜ್ಞಾನ ದಿನವಾಗಿ','ಗಣರಾಜ್ಯ ದಿನವಾಗಿ','ಕಾರ್ಮಿಕ ದಿನವಾಗಿ']),
'folk':('ಯಕ್ಷಗಾನದಲ್ಲಿ ಯಾವ ಅಂಶಗಳು ಸೇರುತ್ತವೆ?','ವೇಷ, ಸಂಗೀತ, ನೃತ್ಯ ಮತ್ತು ಸಂಭಾಷಣೆ',['ಕೇವಲ ವಾದ್ಯ','ಕೇವಲ ಚಿತ್ರಕಲೆ','ಕೇವಲ ಕ್ರೀಡೆ']),
'haraleele':('ವೃದ್ಧ ಮಾಹೇಶ್ವರನ ವೇಷ ಧರಿಸುವವರು ಯಾರು?','ಶಿವನು',['ಹರಿಶ್ಚಂದ್ರ','ರಾಧಾಕೃಷ್ಣನ್','ಶಾಂತಲೆ']),
'hosa-hadu':('ಹೊಸ ಹಾಡಿನ ಆಶಯ ಯಾವುದು?','ಹೊಸ ಚೈತನ್ಯ',['ಹಳೆಯ ವೈಷಮ್ಯ','ಯುದ್ಧದ ಆಸೆ','ವಿರಾಮ ಮಾತ್ರ']),
'parivala':('ಮರಿಗಳು ಯಾವುದರಲ್ಲಿ ಸಿಲುಕಿದವು?','ಬಲೆಯಲ್ಲಿ',['ನದಿಯಲ್ಲಿ','ಗೂಡಿನಲ್ಲಿ','ಮನೆಯೊಳಗೆ']),
'ninna':('ಗಾನರಾಣಿಯರು ಯಾರನ್ನು ಭೇಟಿಯಾದರು?','ಹರಿಶ್ಚಂದ್ರನನ್ನು',['ಶಿವನನ್ನು','ಬೇಡನನ್ನು','ಕಾರಂತರನ್ನು']),
'nadu-nudi':('ಕನ್ನಡ ನಾಡು ನುಡಿ ಪದ್ಯದ ಕೇಂದ್ರ ವಿಷಯ ಯಾವುದು?','ಕನ್ನಡದ ವೈಶಿಷ್ಟ್ಯ',['ಪರ್ವತಾರೋಹಣ','ಚಿತ್ರಕಲೆ ಮಾತ್ರ','ಕೃಷಿ ಉಪಕರಣಗಳು']),
'hemanta':('ಹೇಮಂತದ ದೃಶ್ಯದಲ್ಲಿ ಯಾವುದು ಮುಖ್ಯ?','ಮಂಜು ಮತ್ತು ಚಳಿಗಾಳಿ',['ಬೇಸಿಗೆಯ ಬಿಸಿಲು','ಮರುಭೂಮಿ','ಮಳೆ ಮಾತ್ರ']),
'nannase':('ಕವಯಿತ್ರಿ ಚಿಲುಮೆಯಂತೆ ಏನು ನೀಡಲು ಬಯಸುತ್ತಾರೆ?','ನೆರವು',['ಆಭರಣ','ಬಹುಮಾನ','ಆದೇಶ']),
'putta-hakki':('ಪುಟ್ಟ ಹಕ್ಕಿ ಗೂಡನ್ನು ಹೇಗೆ ಕಟ್ಟುತ್ತದೆ?','ಕಡ್ಡಿಗಳನ್ನು ಸೇರಿಸಿ',['ಕಲ್ಲುಗಳನ್ನು ಬಳಸಿ','ನೀರನ್ನು ಸೇರಿಸಿ','ಪುಸ್ತಕಗಳನ್ನು ಸೇರಿಸಿ']),
'urida-baduku':('ದುಗ್ಧಪ್ಪನ ಮಾತು ಯಾವ ವಿಚಾರವನ್ನು ಒತ್ತಿಹೇಳುತ್ತದೆ?','ಸಮಾನತೆ',['ಜಾತಿಭೇದ','ಸಂಪತ್ತಿನ ಆಸೆ','ಸ್ಪರ್ಧೆ ಮಾತ್ರ']),
'gunasagari':('ಪಂಢರಿಬಾಯಿಯ ಮುಖ್ಯ ಕ್ಷೇತ್ರ ಯಾವುದು?','ಅಭಿನಯ',['ವಿಜ್ಞಾನ','ಕೃಷಿ','ಗಣಿತ'])
}
out=[]
for i,(slug,title,source,labels,sections,qa) in enumerate(rows):
 ch='grade-9-kannada-'+slug+'-reviewed-grid-academic'
 q,a,wrong=choices[slug]; opts=[a]+wrong;n=i%4;opts=opts[n:]+opts[:n]
 out.append(dict(id='grid-kannada-'+slug+'-mcq',subject='Kannada',topic=title,chapter=ch,difficulty='Standard',prompt=q,options=opts,answer=a,explanation=qa[1],type='MCQ'))
 out.append(dict(id='grid-kannada-'+slug+'-written',subject='Kannada',topic=title,chapter=ch,difficulty='Challenge',prompt=qa[0],options=[],answer=qa[1],explanation=qa[1],type='Written response',criteria=[qa[1],'ಪ್ರಶ್ನೆಗೆ ಸಂಬಂಧಿಸಿದ ಪಾಠದ ಉದಾಹರಣೆಯನ್ನು ವಿವರಿಸಿ.']))
(ROOT/'lib/kannada-questions.ts').write_text('import type { PracticeQuestion } from "./practice-data";\n\nexport const kannadaQuestions: PracticeQuestion[] = '+json.dumps(out,ensure_ascii=False,indent=2)+';\n')
