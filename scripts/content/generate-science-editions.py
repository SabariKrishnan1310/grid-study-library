#!/usr/bin/env python3
"""Create or refresh only the GRID-authored science edition sources from reviewed lessons."""
from pathlib import Path
import json, sys
ROOT=Path(__file__).resolve().parents[2]
rows=json.loads((ROOT/'scripts/content/science-lessons.json').read_text())
checks=json.loads((ROOT/'scripts/content/diagnostic-checks.json').read_text())
BIOLOGY_IMAGES = {
    'cell': ('plant-cell.svg', 'Labelled plant cell', 'LadyofHats, Plant cell structure, public domain, Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Plant_cell_structure-en.svg'),
    'tissues': ('animal-tissues.jpg', 'Nervous, smooth muscle, bone and cartilage tissue illustrations', 'Eosino, Animal tissues, CC BY-SA 4.0, Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Animal_tissues.jpg'),
    'reproduction': ('flower-anatomy.png', 'Flower anatomy showing petal, sepal, stamen and pistil', 'Pearson Scott Foresman, Flower Anatomy, public domain, Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Flower_Anatomy_(PSF).png'),
}
for slug,title,subject,source,labels,sections,qa in rows:
    if len(sys.argv) > 1 and slug not in sys.argv[1:]: continue
    ident='grade-9-'+subject.lower()+'-'+slug+'-reviewed'
    folder=ROOT/'content/editions'/ident; folder.mkdir(parents=True,exist_ok=True)
    manifest=dict(id=ident,title=title,subject=subject,grade=9,board='CBSE',chapter=0,sources=[
        dict(reference=f'Entrar {subject} assignment {source}',scope='School handout used to determine scope'),
        dict(reference='GRID original worked examples and diagrams',scope='Explanations and teaching models')])
    if subject == 'Biology' and slug in BIOLOGY_IMAGES:
        asset, alt, attribution, url = BIOLOGY_IMAGES[slug]
        manifest['sources'][1] = dict(reference='GRID original explanations and worked examples', scope='Teaching explanations')
        manifest['sources'].append(dict(reference=attribution+' — '+url, scope='Illustration; reproduced unchanged'))
    (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    pic=f'![{title} teaching diagram: '+', '.join(labels)+f'](__GRID_BASE__/media/grid-science-{slug}.svg)'
    if subject == 'Biology' and slug in BIOLOGY_IMAGES:
        asset, alt, attribution, url = BIOLOGY_IMAGES[slug]
        pic = f'![{alt}](__GRID_BASE__/media/biology/{asset})\n\n*[{attribution}]({url}).*'
        if slug == 'tissues':
            pic += ' *Panels, clockwise from top left: nervous tissue, smooth muscle, cartilage and bone.*'
        if slug == 'reproduction':
            pic += ' *The pistil includes the stigma, style and ovary. Pollination is the transfer of pollen to the stigma.*'
    if slug == 'classification' and subject == 'Biology':
        pic = ('**Plant-group comparison**\n\n'
               '| Group | Distinguishing feature |\n| --- | --- |\n'
               '| Algae | Often lack true roots, stems and leaves |\n'
               '| Bryophytes | Lack well-developed vascular tissue |\n'
               '| Pteridophytes | Vascular tissue and spores |\n'
               '| Gymnosperms | Seeds not enclosed in fruit |\n'
               '| Angiosperms | Flowers and seeds enclosed in fruit |')
    academic='## Visual model\n\n'+pic+'\n\n'+'\n\n'.join('## '+h+'\n\n'+b for h,b in sections)+'\n\n## Check and explain\n\n### '+qa[0]+'\n\n'+qa[1]+'\n'
    revision='## Revision guide\n\n'+'\n\n'.join('- **'+h+'** — '+b for h,b in sections if h!='Worked example')+'\n\n'+pic+'\n\n## Check your understanding\n\n**'+qa[0]+'**\n\n'+qa[1]+'\n'
    recall='## Recall checklist\n\n'+'\n\n'.join('- **'+h+'** — '+b.split('. ')[0].rstrip('.')+'.' for h,b in sections)+'\n\n'+pic+'\n\n## Recall question\n\n'+qa[0]+'\n'
    if (ROOT/('scripts/content/'+slug+'-supplement.md')).exists():
        academic += '\n' + (ROOT/('scripts/content/'+slug+'-supplement.md')).read_text()
    question, explanation = checks[slug]
    academic += '\n## Diagnose a misconception\n\n'+question+'\n\n**Reasoning:** '+explanation+'\n'
    for tier in ('revision','recall'):
        extra = ROOT/('scripts/content/'+slug+'-'+tier+'-supplement.md')
        if extra.exists():
            if tier == 'revision': revision += '\n' + extra.read_text()
            else: recall += '\n' + extra.read_text()
    for tier,body in [('academic',academic),('revision',revision),('recall',recall)]:
        (folder/(tier+'.md')).write_text(body)
