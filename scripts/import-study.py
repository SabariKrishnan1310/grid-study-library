"""Import the Study output directory. Run with the source output directory as argument."""
from pathlib import Path
from bs4 import BeautifulSoup
import sys, re, json, base64, hashlib, shutil, subprocess
src=Path(sys.argv[1]).resolve()
root=Path(__file__).resolve().parents[1]
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def meta(name,title):
    low=name.lower()
    subject=next((v for k,v in [('science','Science'),('math','Mathematics'),('english','English'),('history','History'),('geograph','Geography'),('ai-','Artificial Intelligence'),('skills','Artificial Intelligence'),('literacy','Artificial Intelligence'),('sst','Social Science')] if k in low),'General')
    m=re.search(r'(?:ch(?:apter)?|unit)[- ]*(\d+)',low)
    return dict(title=title,grade=9,board="CBSE",subject=subject,chapter=int(m.group(1)) if m else 0,kind="Revision" if any(x in low for x in ['revision','review','exam-sheet','formula']) else "Notes")
def write_note(name, title, body, extra):
    ident=slug(name)
    data=meta(name,title); data.update(id=ident,**extra)
    (root/'content/chapters'/f'{ident}.md').write_text('---\n'+json.dumps(data,ensure_ascii=False,indent=2)+'\n---\n\n'+body,encoding='utf8')
    return ident
ledger=[]
for p in sorted((src/'html').glob('*.html')):
    soup=BeautifulSoup(p.read_text(encoding='utf8'),'html.parser')
    title=(soup.h1 or soup.title)
    title=title.get_text(' ',strip=True) if title else p.stem.replace('-',' ')
    name=p.stem
    archive=root/'public/archive'/p.name
    shutil.copy2(p,archive)
    body=soup.body or soup
    for tag in body.select('script, style, link, noscript'): tag.decompose()
    for img in body.select('img'):
        val=img.get('src','')
        if val.startswith('data:image/') and ';base64,' in val:
            try:
                header,encoded=val.split(',',1)
                ext={'svg+xml':'svg','jpeg':'jpg'}.get(header.split('/')[1].split(';')[0],header.split('/')[1].split(';')[0])
                raw=base64.b64decode(encoded)
                fn=hashlib.sha256(raw).hexdigest()[:20]+'.'+ext
                (root/'public/media'/fn).write_bytes(raw)
                img['src']='__GRID_BASE__/media/'+fn
            except Exception: pass
        elif val and not val.startswith(('http:','https:','data:')):
            f=(p.parent/val).resolve()
            if f.is_file():
                raw=f.read_bytes(); fn=hashlib.sha256(raw).hexdigest()[:20]+f.suffix
                (root/'public/media'/fn).write_bytes(raw); img['src']='__GRID_BASE__/media/'+fn
    # Keep original semantic markup and SVG, with the source file available in the archive.
    html=str(body)
    ident=write_note(name,title,html,dict(archive=p.name))
    ledger.append(dict(source=str(p.relative_to(src)),id=ident,method="HTML content import",review="Check custom layout and diagrams"))
for p in sorted((src/'pdf').glob('*.pdf')):
    ident=slug(p.stem)
    shutil.copy2(p,root/'public/archive'/p.name)
    if (root/'content/chapters'/f'{ident}.md').exists():
        ledger.append(dict(source=str(p.relative_to(src)),id=ident,method="PDF archive matching HTML")); continue
    res=subprocess.run(['pdftotext','-layout',str(p),'-'],capture_output=True,text=True)
    pages=[x.strip() for x in res.stdout.split('\f') if x.strip()]
    body='\n\n'.join('## Page '+str(i+1)+'\n\n'+ '\n'.join(' '.join(line.split()) for line in page.splitlines() if line.strip()) for i,page in enumerate(pages))
    ident=write_note(p.stem,p.stem.replace('-',' '),body,dict(archive=p.name,pdfOnly=True))
    ledger.append(dict(source=str(p.relative_to(src)),id=ident,method="PDF text extraction",review="Original PDF retained for figures and layout"))
(root/'content/migration-ledger.json').write_text(json.dumps(ledger,indent=2,ensure_ascii=False))
print('Imported',len(list((root/'content/chapters').glob('*.md'))),'chapters;',len(ledger),'source files')
