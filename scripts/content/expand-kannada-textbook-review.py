#!/usr/bin/env python3
"""Scoped review against the matching KSEEB first-language textbook scan."""
from pathlib import Path
import hashlib, json
ROOT=Path(__file__).resolve().parents[2]
URL='https://cdn1.byjus.com/wp-content/uploads/2022/09/KSEEB-Class-9-Kannada-1st-Language-Textbook.pdf'
DATA={
'jayapura': {
 'pages':'24–29','printed':'12–17',
 'sections':[
 ('ಪ್ರಯಾಣದ ನೆನಪು','ಕೆ. ಶಿವರಾಮ ಕಾರಂತರು ಹದಿನೈದು ವರ್ಷಗಳ ಹಿಂದೆ ಜಯಪುರಕ್ಕೆ ಹೋಗಿದ್ದರು. ಈ ಬಾರಿ ಶ್ರೀಪತಿಯೊಂದಿಗೆ ರೈಲಿನಿಂದ ಇಳಿದಾಗ ಸ್ನೇಹಿತರಾದ ರೈಗಳು ಅವರನ್ನು ತಮ್ಮ ಮನೆಗೆ ಕರೆದುಕೊಂಡು ಹೋದರು.'),
 ('ನಗರದ ಬೀದಿಗಳು','ಅಗಲವಾದ ನೇರ ಬೀದಿಗಳು, ದೇಶೀ ವಾಸ್ತುಶಿಲ್ಪದ ಅಂಗಡಿ ಮನೆಗಳು ಮತ್ತು ಚೌಕಗಳು ಲೇಖಕರ ಗಮನ ಸೆಳೆಯುತ್ತವೆ. ಜನರ ಬಣ್ಣಬಣ್ಣದ ಉಡುಗೆ ತೊಡುಗೆಗಳನ್ನೂ ಅವರು ವರ್ಣಿಸುತ್ತಾರೆ.'),
 ('ಅಂಬೇರಿನ ಬದಲಾವಣೆ','ಹಿಂದಿನ ಭೇಟಿಯಲ್ಲಿ ಜನವಸತಿ ಇಲ್ಲದ ಅಂಬೇರಿನಲ್ಲಿ ಈಗ ನೂರಾರು ಸಿಂಧಿ ಕುಟುಂಬಗಳು ಮನೆ ಮಾಡಿಕೊಂಡಿವೆ ಎಂದು ಲೇಖಕರು ಹೇಳುತ್ತಾರೆ. ಅಲ್ಲಿನ ಅರಮನೆ ಮತ್ತು ದೇವಾಲಯಗಳನ್ನೂ ನೋಡುತ್ತಾರೆ.'),
 ('ವಿಜ್ಞಾನ ಮತ್ತು ಕಲೆ','ಜಂತರ್ ಮಂತರ್‌ನ ಸಾಧನಗಳು ಕಾಲ ಮತ್ತು ಆಕಾಶಕಾಯಗಳ ಚಲನೆಯನ್ನು ಅಳೆಯುವ ಉದ್ದೇಶ ಹೊಂದಿವೆ. ಗೆಳೆಯರ ಏರ್ಪಾಡಿನಿಂದ ಲೇಖಕರಿಗೆ ಜನಪದ ನೃತ್ಯ ನೋಡುವ ಅವಕಾಶವೂ ಸಿಗುತ್ತದೆ.')],
 'qa':('ಹಿಂದಿನ ಭೇಟಿಗೂ ಈ ಭೇಟಿಗೂ ಅಂಬೇರಿನಲ್ಲಿ ಕಂಡ ವ್ಯತ್ಯಾಸವೇನು?','ಹಿಂದಿನ ಭೇಟಿಯಲ್ಲಿ ಅಂಬೇರಿನಲ್ಲಿ ಜನವಸತಿ ಇರಲಿಲ್ಲ. ಈ ಬಾರಿ ಅಲ್ಲಿ ನೂರಾರು ಸಿಂಧಿ ಕುಟುಂಬಗಳು ನೆಲೆಸಿರುವುದನ್ನು ಲೇಖಕರು ಗಮನಿಸುತ್ತಾರೆ.'),
 'extra':{
 'academic':"""### ನಗರವನ್ನು ವರ್ಣಿಸುವ ವಿಧಾನ

ನೇರ ಬೀದಿಗಳ ರೂಪ, ಅಂಗಡಿ ಮನೆಗಳ ವಿನ್ಯಾಸ ಮತ್ತು ಜನರ ಉಡುಗೆಗಳನ್ನು ಜೊತೆಯಾಗಿ ವರ್ಣಿಸುವುದರಿಂದ ನಗರವು ಓದುಗರ ಕಣ್ಣೆದುರು ಬರುತ್ತದೆ. ಅಂಬೇರಿನ ಹಿಂದಿನ ಮತ್ತು ಈಗಿನ ಸ್ಥಿತಿಯನ್ನು ಹೋಲಿಸುವುದು ಕಾಲದ ಬದಲಾವಣೆಯನ್ನು ತಿಳಿಸುತ್ತದೆ.

### ಜಂತರ್ ಮಂತರ್ ಮತ್ತು ಜನಪದ ನೃತ್ಯ

ಜಂತರ್ ಮಂತರ್‌ನಲ್ಲಿ ಗಡಿಯಾರ ಮತ್ತು ಆಕಾಶಕಾಯಗಳ ಅಧ್ಯಯನಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಸಾಧನಗಳನ್ನು ಲೇಖಕರು ಗಮನಿಸುತ್ತಾರೆ. ಜನಪದ ನೃತ್ಯದ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಮಹಿಳಾ ವೇಷಧಾರಿಗಳ ನೃತ್ಯ, ವಾದ್ಯ ಮತ್ತು ಹಾಡುಗಳನ್ನು ವರ್ಣಿಸುತ್ತಾರೆ. ವಿಜ್ಞಾನ ಮತ್ತು ಕಲೆಯ ಬಗ್ಗೆ ಅವರ ಆಸಕ್ತಿ ಎರಡೂ ಸಂದರ್ಭಗಳಲ್ಲಿ ಕಾಣುತ್ತದೆ.

**ಉತ್ತರ ಬರೆಯುವ ವಿಧಾನ** — ನಗರವನ್ನು ಹೇಗೆ ವರ್ಣಿಸಿದ್ದಾರೆ ಎಂಬ ಪ್ರಶ್ನೆಗೆ ಬೀದಿಗಳ ವಿನ್ಯಾಸದ ಒಂದು ಉದಾಹರಣೆ ಮತ್ತು ಜನರ ಉಡುಗೆಯ ಮತ್ತೊಂದು ಉದಾಹರಣೆ ನೀಡಿ.""",
 'revision':"""- ಹಿಂದಿನ ಭೇಟಿ → ಹದಿನೈದು ವರ್ಷಗಳ ಹಿಂದೆ; ಈ ಬಾರಿ ಶ್ರೀಪತಿಯೊಂದಿಗೆ ಪ್ರಯಾಣ.
- ಅಂಬೇರ್ → ಜನವಸತಿಯ ಬದಲಾವಣೆ ಮತ್ತು ಅರಮನೆಯ ವಾಸ್ತುಶಿಲ್ಪ.
- ಜಂತರ್ ಮಂತರ್ → ಆಕಾಶಕಾಯಗಳ ಅಧ್ಯಯನಕ್ಕೆ ಸಾಧನಗಳು.
- ಜನಪದ ನೃತ್ಯ → ಗೆಳೆಯರು ಏರ್ಪಡಿಸಿದ ಕಾರ್ಯಕ್ರಮ; ಹಾಡು ಮತ್ತು ವಾದ್ಯಗಳೊಂದಿಗೆ ನೃತ್ಯ.""",
 'recall':"""೧. ಈ ಭೇಟಿಯಲ್ಲಿ ಲೇಖಕರ ಜೊತೆಗಿದ್ದವರು ಯಾರು?
೨. ಅಂಬೇರಿನ ಜನವಸತಿಯಲ್ಲಿ ಯಾವ ಬದಲಾವಣೆ ಕಂಡಿತು?
೩. ಜಂತರ್ ಮಂತರ್‌ನಲ್ಲಿ ಲೇಖಕರ ಗಮನ ಸೆಳೆದದ್ದು ಏನು?
೪. ಜನಪದ ನೃತ್ಯದ ವರ್ಣನೆಯಲ್ಲಿ ಯಾವ ಎರಡು ವಿವರಗಳಿವೆ?"""
 }},
'teacher': {
 'pages':'47–53','printed':'35–41',
 'sections':[
 ('ಪರಿಚಯ','ಸಮಿತಿ ರಚನೆಯ ಈ ವ್ಯಕ್ತಿಚಿತ್ರದಲ್ಲಿ ಸರ್ವೇಪಲ್ಲಿ ರಾಧಾಕೃಷ್ಣನ್ ಅವರ ಶಿಕ್ಷಣ, ಅಧ್ಯಾಪನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸೇವೆಯನ್ನು ಪರಿಚಯಿಸಲಾಗಿದೆ. ಅವರು ತತ್ವಜ್ಞಾನಿಯೂ ಭಾರತದ ರಾಷ್ಟ್ರಪತಿಯೂ ಆಗಿದ್ದರು.'),
 ('ವಿದ್ಯಾರ್ಥಿ ಜೀವನ','ತಿರುಟ್ಟಣಿಯಲ್ಲಿ ಜನಿಸಿದ ರಾಧಾಕೃಷ್ಣನ್ ತತ್ವಶಾಸ್ತ್ರದಲ್ಲಿ ಆಸಕ್ತಿ ಬೆಳೆಸಿಕೊಂಡರು. ಮದ್ರಾಸಿನ ಕ್ರಿಶ್ಚಿಯನ್ ಕಾಲೇಜಿನಲ್ಲಿ ತತ್ವಶಾಸ್ತ್ರವನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ ಎಂ.ಎ. ಪದವಿ ಪಡೆದರು.'),
 ('ಅಧ್ಯಾಪನ','ಅವರು ಮದ್ರಾಸು, ಮೈಸೂರು ಮತ್ತು ಕಲ್ಕತ್ತಾ ಮೊದಲಾದ ಕಡೆ ಅಧ್ಯಾಪನ ಮಾಡಿದರು. ಮೈಸೂರಿನಿಂದ ಕಲ್ಕತ್ತಾಕ್ಕೆ ಹೊರಡುವಾಗ ವಿದ್ಯಾರ್ಥಿಗಳು ತೋರಿಸಿದ ಗೌರವವು ಅವರ ಗುರು-ಶಿಷ್ಯ ಸಂಬಂಧವನ್ನು ತೋರಿಸುತ್ತದೆ.'),
 ('ಸಾರ್ವಜನಿಕ ಸೇವೆ','ಭಾರತದ ರಾಯಭಾರಿ, ಉಪರಾಷ್ಟ್ರಪತಿ ಮತ್ತು ರಾಷ್ಟ್ರಪತಿಯಾಗಿ ಸೇವೆ ಸಲ್ಲಿಸಿದರು. ಅವರ ಜನ್ಮದಿನವಾದ ಸೆಪ್ಟೆಂಬರ್ ೫ ಅನ್ನು ಭಾರತದಲ್ಲಿ ಶಿಕ್ಷಕರ ದಿನವಾಗಿ ಆಚರಿಸಲಾಗುತ್ತದೆ.')],
 'qa':('ಮೈಸೂರಿನಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳು ರಾಧಾಕೃಷ್ಣನ್ ಅವರಿಗೆ ಹೇಗೆ ಗೌರವ ಸಲ್ಲಿಸಿದರು?','ಅವರು ಕಲ್ಕತ್ತಾಕ್ಕೆ ಹೊರಡುವಾಗ ವಿದ್ಯಾರ್ಥಿಗಳು ರೈಲ್ವೆ ನಿಲ್ದಾಣಕ್ಕೆ ಬಂದರು. ಸಾರೋಟಿಗೆ ಕುದುರೆಯನ್ನು ಕಟ್ಟದೆ ತಾವೇ ಅದನ್ನು ಎಳೆದುಕೊಂಡು ಹೋದರು. ಈ ಸಂದರ್ಭವು ಗುರುಗಳ ಮೇಲಿನ ಗೌರವವನ್ನು ತೋರಿಸುತ್ತದೆ.'),
 'extra':{
 'academic':"""### ವ್ಯಕ್ತಿಚಿತ್ರದ ಸಾಕ್ಷ್ಯ

ಶಿಕ್ಷಕರಾಗಿ ರಾಧಾಕೃಷ್ಣನ್ ಅವರಿಗೆ ವಿದ್ಯಾರ್ಥಿಗಳಲ್ಲಿ ಇದ್ದ ಗೌರವವನ್ನು ಮೈಸೂರಿನ ಬೀಳ್ಕೊಡುಗೆಯ ಘಟನೆ ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ. ವಿದ್ಯಾರ್ಥಿಗಳು ಅವರ ಸಾರೋಟನ್ನು ತಾವೇ ಎಳೆದರು. ಈ ಘಟನೆಯನ್ನು ಅವರ ಬೋಧನಾ ಸೇವೆಯ ವಿವರಣೆಯೊಂದಿಗೆ ಜೋಡಿಸಿ ಉತ್ತರಿಸಬಹುದು.

### ಚಿಂತನೆ ಮತ್ತು ಸೇವೆ

ಭಾರತೀಯ ತತ್ವಶಾಸ್ತ್ರ ಮತ್ತು ಸಂಸ್ಕೃತಿಯನ್ನು ವಿದೇಶದ ಓದುಗರಿಗೆ ಪರಿಚಯಿಸುವ ಕೆಲಸವನ್ನು ಅವರ ಬರವಣಿಗೆ ಮಾಡಿತು ಎಂದು ಪಾಠ ವಿವರಿಸುತ್ತದೆ. ಶಿಕ್ಷಕರ ದಿನದ ಉಲ್ಲೇಖವು ವ್ಯಕ್ತಿಯ ಜೀವನಸಾಧನೆಯನ್ನು ಶಿಕ್ಷಕರ ಪಾತ್ರದೊಂದಿಗೆ ಜೋಡಿಸುತ್ತದೆ.

**ಮಾದರಿ ವಿವರಣೆ** — ವಿದ್ಯಾರ್ಥಿಗಳ ಬೀಳ್ಕೊಡುಗೆ ಅವರ ಅಧ್ಯಾಪನಕ್ಕೆ ದೊರೆತ ಗೌರವವನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಸಾರ್ವಜನಿಕ ಹುದ್ದೆಗಳಲ್ಲಿ ಮಾಡಿದ ಸೇವೆ ವ್ಯಕ್ತಿಚಿತ್ರದ ವ್ಯಾಪ್ತಿಯನ್ನು ತರಗತಿಯಾಚೆಗೆ ವಿಸ್ತರಿಸುತ್ತದೆ.""",
 'revision':"""- ತಿರುಟ್ಟಣಿ → ಜನ್ಮಸ್ಥಳ.
- ಮದ್ರಾಸಿನ ಕ್ರಿಶ್ಚಿಯನ್ ಕಾಲೇಜು → ತತ್ವಶಾಸ್ತ್ರದ ಅಧ್ಯಯನ.
- ಮೈಸೂರು → ವಿದ್ಯಾರ್ಥಿಗಳ ಆತ್ಮೀಯ ಬೀಳ್ಕೊಡುಗೆ.
- ರಾಯಭಾರಿ, ಉಪರಾಷ್ಟ್ರಪತಿ, ರಾಷ್ಟ್ರಪತಿ → ಸಾರ್ವಜನಿಕ ಸೇವೆ.
- ಸೆಪ್ಟೆಂಬರ್ ೫ → ಭಾರತದಲ್ಲಿ ಶಿಕ್ಷಕರ ದಿನ.""",
 'recall':"""೧. ಪಾಠವು ಯಾವ ಸಾಹಿತ್ಯ ಪ್ರಕಾರಕ್ಕೆ ಸೇರಿದೆ?
೨. ಮೈಸೂರಿನ ಬೀಳ್ಕೊಡುಗೆಯ ಘಟನೆ ಏನನ್ನು ತೋರಿಸುತ್ತದೆ?
೩. ರಾಧಾಕೃಷ್ಣನ್ ಅವರ ಎರಡು ಸಾರ್ವಜನಿಕ ಹುದ್ದೆಗಳನ್ನು ಹೆಸರಿಸಿ.
೪. ಶಿಕ್ಷಕರ ದಿನವನ್ನು ಯಾವ ದಿನ ಆಚರಿಸಲಾಗುತ್ತದೆ?"""
 }}
}
for slug,d in DATA.items():
 for tier in ('academic','revision','recall'):
  rid=f'grade-9-kannada-{slug}-reviewed-grid-{tier}'
  path=ROOT/'content/chapters'/f'{rid}.md'
  old=path.read_text()
  header=old.split('---',2)[1]
  title=header.split('title: "',1)[1].split('"',1)[0]
  pic=f'![{title}](__GRID_BASE__/media/grid-kannada-{slug}.svg)'
  if tier=='academic':
   body='## ದೃಶ್ಯ ಅಧ್ಯಯನ\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+v for h,v in d['sections'])+'\n\n## ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರ\n\n### '+d['qa'][0]+'\n\n'+d['qa'][1]
  elif tier=='revision':
   body='## ಮುಖ್ಯ ಅಂಶಗಳು\n\n'+'\n\n'.join('- **'+h+'** — '+v for h,v in d['sections'])+'\n\n'+pic+'\n\n## ಅಭ್ಯಾಸ\n\n**'+d['qa'][0]+'**\n\n'+d['qa'][1]
  else:
   body='## ತ್ವರಿತ ಪುನರಾವರ್ತನೆ\n\n'+'\n\n'.join('- **'+h+'**' for h,v in d['sections'])+'\n\n'+pic+'\n\n## ಸ್ವಯಂ ಪರೀಕ್ಷೆ'
  body+='\n\n## ಪಾಠದ ಸಾಕ್ಷ್ಯ ಮತ್ತು ಅಭ್ಯಾಸ\n\n'+d['extra'][tier]+'\n\n## Source references\n\n- KSEEB Grade IX Kannada First Language, PDF pp. '+d['pages']+' (matching title; school edition unconfirmed).\n- GRID original explanations and practice.\n'
  path.write_text('---'+header+'---\n'+body)
  folder=ROOT/'content/editions'/f'grade-9-kannada-{slug}-reviewed'
  (folder/f'{tier}.md').write_text(body)
 # Manifest matches generate-kannada-editions.py.
 manifest=ROOT/'content/editions'/f'grade-9-kannada-{slug}-reviewed'/'manifest.json'
 m=json.loads(manifest.read_text())
 m['sources'][0]={'reference':'KSEEB Grade IX Kannada First Language · '+m['title'],'url':URL,'scope':'Matching-title textbook scan, PDF pages '+('24–28' if slug=='jayapura' else '47–52')+'; school edition unconfirmed'}
 manifest.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
ledger=[]
for slug,d in DATA.items():
 for tier in ('academic','revision','recall'):
  rid=f'grade-9-kannada-{slug}-reviewed-grid-{tier}'
  p=ROOT/'content/chapters'/f'{rid}.md'
  ledger.append(dict(resourceId=rid,sha256=hashlib.sha256(p.read_bytes()).hexdigest(),academicStatus='partial-source-review',sourceEvidence=[f'KSEEB Grade IX Kannada First Language scan, PDF pp. {d["pages"]}, printed pp. {d["printed"]}'],sourceUrl=URL,scope='Visually compared matching-title lesson; reviewed narrative sequence, named persons and contextual examples; original tier-specific practice.',limits='Publisher-marked scan hosted by a third party. Official server timed out. School edition and native-speaker review remain unconfirmed.'))
for row in ledger:
 row['sourceEvidence'].append(row.pop('sourceUrl'))
 row['sourceReview'] = row.pop('scope') + ' ' + row.pop('limits')
(ROOT/'docs/qa/academic-excellence/kannada-textbook-ledger.json').write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+'\n')
print('Updated',len(ledger),'resources')
