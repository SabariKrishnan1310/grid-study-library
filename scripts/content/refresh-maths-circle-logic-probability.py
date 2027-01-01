#!/usr/bin/env python3
"""Add source-reviewed geometry, logic and probability teaching checks to all editions."""
from pathlib import Path
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[2]
MEDIA = ROOT / 'public/media/maths-circle-logic-reviewed'
MEDIA.mkdir(parents=True, exist_ok=True)

figures = {
'circles': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" role="img" aria-labelledby="title"><title id="title">A radius of 5 cm, perpendicular distance 3 cm and half-chord 4 cm</title>
<rect width="480" height="360" rx="12" fill="#f6f8fc"/><circle cx="225" cy="195" r="120" fill="#e3eeff" stroke="#214b84" stroke-width="2.5"/>
<path d="M129 123H321 M225 195V123 L321 123 L225 195" fill="none" stroke="#185a91" stroke-width="3"/>
<path d="M225 137H239V123" fill="none" stroke="#185a91" stroke-width="2"/>
<g fill="#182d49" font-family="sans-serif" font-size="16"><text x="113" y="117">A</text><text x="330" y="117">B</text><text x="210" y="113">M</text><text x="210" y="214">O</text><text x="171" y="114">4 cm</text><text x="270" y="114">4 cm</text><text x="162" y="166">3 cm</text><text x="279" y="174">5 cm</text><text x="18" y="344">AB = 8 cm  ·  OM is perpendicular to AB</text></g></svg>''',
'propositions': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 210" role="img" aria-labelledby="title"><title id="title">An implication and its converse need separate proofs</title><rect width="480" height="210" rx="12" fill="#f6f8fc"/>
<g fill="#e3eeff" stroke="#214b84" stroke-width="2"><rect x="18" y="48" width="170" height="52" rx="8"/><rect x="292" y="48" width="170" height="52" rx="8"/></g>
<g fill="none" stroke="#214b84" stroke-width="2.5"><path d="M188 61H287l-8 -6m8 6 -8 6"/><path d="M292 88H193l8 -6m-8 6 8 6"/></g>
<g font-family="sans-serif" font-size="15" fill="#182d49" text-anchor="middle"><text x="103" y="71">Multiple of 4</text><text x="377" y="71">Even integer</text><text x="240" y="39">Original</text><text x="240" y="122">Converse</text><text x="240" y="158">6 is even, but not a multiple of 4.</text><text x="240" y="181">The converse is false.</text></g></svg>''',
'probability': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 225" role="img" aria-labelledby="title"><title id="title">Observed heads frequency 0.6 compared with fair coin model 0.5</title><rect width="480" height="225" rx="12" fill="#f6f8fc"/>
<g font-family="sans-serif" font-size="15" fill="#182d49"><text x="16" y="34">Fair coin model</text><text x="16" y="92">18 heads in 30</text><text x="16" y="193">Probability scale</text></g>
<g fill="#dce4ef"><rect x="152" y="19" width="280" height="22" rx="3"/><rect x="152" y="77" width="280" height="22" rx="3"/></g>
<rect x="152" y="19" width="140" height="22" rx="3" fill="#235b99"/><rect x="152" y="77" width="168" height="22" rx="3" fill="#168477"/>
<g font-family="sans-serif" font-size="14" fill="#182d49"><text x="298" y="36">0.5</text><text x="326" y="94">0.6</text><text x="148" y="151">0</text><text x="287" y="151">0.5</text><text x="425" y="151">1</text></g><path d="M152 130H432 M152 125V135 M292 125V135 M432 125V135" stroke="#182d49" fill="none" stroke-width="2"/></svg>'''
}
for name, svg in figures.items():
    (MEDIA / (name + '.svg')).write_text(svg + '\n')

additions = {
'circles': {
'academic': """### Why chord length depends on distance

Let O be the centre, AB a chord and M the foot of the perpendicular from O to AB. The right triangles OMA and OMB have equal hypotenuses OA = OB and the common side OM. By RHS congruence, AM = MB. With radius r and distance d, Pythagoras gives AM = √(r² − d²), hence AB = 2√(r² − d²). A diameter occurs at d = 0. At d = r the chord degenerates to a point.

For a fixed radius, a greater d gives a smaller chord. Conversely, equal chord lengths give equal values of d because d is nonnegative. These comparisons require the same circle or equal radii.

### Two parallel chords

Parallel chords of lengths 10 cm and 24 cm lie on opposite sides of the centre, 17 cm apart. Let their distances from the centre be x and y. Then x + y = 17, x² = r² − 25 and y² = r² − 144. Subtraction gives (x − y)(x + y) = 119, so x − y = 7. Thus x = 12 and y = 5, giving r = 13 cm. Check that the distances add to 17 and the half-chords are 5 and 12.

### Follow the intercepted arc

An inscribed angle intercepts the arc between its endpoints that does not contain its vertex. A 120° minor arc gives an inscribed angle of 60° at a point on the major arc. At a point on the minor arc the intercepted major arc measures 240°, so the inscribed angle is 120°. The opposite angles of the resulting cyclic quadrilateral add to 180°.""",
'revision': """### Chord and arc checks

For a chord at distance d in a circle of radius r, length = 2√(r² − d²). The perpendicular from the centre bisects the chord. Equal chords in the same circle are equally distant from the centre.

A central angle of 120° gives a 60° inscribed angle on the major arc. The opposite angle on the minor arc is 120°. Always identify the arc not containing the vertex.""",
'recall': """### Quick checks

- Radius 13, chord 10 → distance 12.
- Radius 13, chord 24 → distance 5.
- Opposite angles of a cyclic quadrilateral sum to 180°.
- For an inscribed angle, locate the intercepted arc first."""
},
'propositions': {
'academic': """### Test both directions

For statements P and Q, the converse of P ⇒ Q is Q ⇒ P. The contrapositive is ¬Q ⇒ ¬P. The original and contrapositive have the same truth value. The converse is a separate claim. A counterexample must satisfy the hypothesis and fail the conclusion.

For positive integers, a square has an odd number of positive factors. Pair each divisor d with n/d. Every pair contains two different factors except when d² = n, which gives one unpaired factor. Conversely, if the number of positive factors is odd, some pair must contain the same factor twice, so n is a square. Both directions are true.

### Converse of the Pythagorean theorem

Suppose a triangle has side lengths a, b and c with a² + b² = c². Construct a right triangle with legs a and b. Its hypotenuse is √(a² + b²) = c. The constructed and original triangles have three equal corresponding sides, so SSS makes them congruent. The angle opposite c in the original is therefore 90°.

### Check the domain and wording

“If a number is divisible by 8, it is divisible by both 2 and 4” is true for integers. Its converse is false because 4 is divisible by 2 and 4 but not by 8. The phrase “divisible by 3 if its digit sum is divisible by 3” states the direction digit sum ⇒ divisibility. The reverse is also true for decimal integers, since 10 ≡ 1 mod 3.""",
'revision': """### Direction checklist

Write P ⇒ Q, then Q ⇒ P. Test each separately. For a false claim, find a case where the hypothesis holds and conclusion fails. A multiple of 8 is divisible by 4, but 4 disproves the converse. The contrapositive ¬Q ⇒ ¬P is equivalent to the original.""",
'recall': """### Retrieve the distinction

- Converse → swap hypothesis and conclusion.
- Counterexample → true hypothesis, false conclusion.
- Square ⇔ odd number of positive factors → pair divisors.
- Pythagoras converse → construct a right triangle and use SSS."""
},
'probability': {
'academic': """### When the second draw changes

A bag contains two blue counters and one red counter. Draw twice without replacement, choosing each remaining counter uniformly. P(blue then red) = (2/3)(1/2) = 1/3. P(red then blue) = (1/3)(2/2) = 1/3. These paths are disjoint, so P(one of each) = 2/3. The chance of two blues is (2/3)(1/2) = 1/3. The three possible colour sequences have total probability 1.

With replacement and mixing, P(one of each) is 4/9. State the replacement rule before multiplying. The difference comes from the changed contents of the bag.

### Compare evidence with a model

![Observed and model probabilities on a common scale](__GRID_BASE__/media/maths-circle-logic-reviewed/probability.svg)

A coin produces 18 heads in 30 tosses. The observed proportion is 0.6. A fair-coin model predicts 0.5 for each independent toss. A difference in a small sample is possible even for a fair coin. Repeat under comparable conditions before making a stronger judgement.

### Choose the correct denominator

In the travel table, 180 of 2,000 people are over 50 and prefer train, so the joint probability is 180/2,000 = 0.09. If selection is restricted to the over-50 group, the denominator is 100 + 180 + 20 + 100 = 400, giving 180/400 = 0.45. Identify the population from which the person is selected.""",
'revision': """### Replacement and denominators

With two blue and one red, P(blue then red) without replacement = (2/3)(1/2) = 1/3. With replacement it is (2/3)(1/3) = 2/9. For a restricted selection, count only the eligible group in the denominator.""",
'recall': """### Retrieval check

- Without replacement → update the remaining counts.
- With replacement → restore the original counts.
- Joint survey event → divide by the whole surveyed group.
- Restricted selection → divide by the eligible group."""
}
}

published = {}
for name, tiers in additions.items():
    published[name] = set()
    folder = ROOT / f'content/editions/grade-9-maths-{name}-reviewed'
    manifest = json.loads((folder / 'manifest.json').read_text())
    chapter = {'circles': 5, 'propositions': 9, 'probability': 7}[name]
    manifest['chapter'] = chapter
    refs = manifest.get('sources', [])
    if name == 'circles':
        refs.insert(0, {'reference':'NCERT Ganita Manjari Grade 9 Part I Chapter 5, sections 5.1–5.8', 'url':'https://ncert.nic.in/textbook/pdf/iemh105.pdf', 'scope':'Circle definitions, chords, central and inscribed angles, concyclicity'})
    elif name == 'propositions':
        refs.insert(0, {'reference':'Entrar Mathematics assignment 021, Ganita Manjari Grade 9 Part II Chapter 9', 'scope':'Textbook chapter pages 1–7, converse, counterexamples and proof'})
    refs = list({r['reference']:r for r in refs}.values())
    manifest['sources'] = refs
    (folder / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    source = '## Source references\n\n' + '\n'.join('- ' + ('[' + r['reference'] + '](' + r['url'] + ')' if 'url' in r else r['reference']) for r in refs)
    for tier, extra in tiers.items():
        for page in sorted((ROOT / 'content/chapters').glob(f'grade-9-maths-{name}-reviewed-grid-{tier}.md')):
            original = re.sub(r'(?m)^chapter: 0$', f'chapter: {chapter}', page.read_text())
            body = original.split('\n## New-book review')[0].split('\n## Source references')[0].rstrip()
            figure = f'\n\n![{name.capitalize()} teaching model](__GRID_BASE__/media/maths-circle-logic-reviewed/{name}.svg)' if tier == 'academic' else ''
            page.write_text(body + '\n\n## New-book review\n\n' + extra + figure + '\n\n' + source + '\n')
            published[name].add(page)
        guided_patterns = {'circles':f'grade-9-circles-guided-{tier}.md','propositions':f'grade-9-propositions-study-grid-{tier}.md','probability':f'grade-9-probability-guided-{tier}.md'}
        page = ROOT / 'content/chapters' / guided_patterns[name]
        if page.exists():
            original = re.sub(r'(?m)^chapter: 0$', f'chapter: {chapter}', page.read_text())
            body = original.split('\n## New-book review')[0].split('\n## Source references')[0].rstrip()
            page.write_text(body + '\n\n## New-book review\n\n' + extra + '\n\n' + source + '\n')
            published[name].add(page)

sources = {
 'ncert-5': {'reference':'NCERT Grade 9 Ganita Manjari Part I Ch 5 §§5.1–5.8','url':'https://ncert.nic.in/textbook/pdf/iemh105.pdf'},
 'ncert-7': {'reference':'NCERT Grade 9 Ganita Manjari Part I Ch 7 §§7.1–7.4','url':'https://ncert.nic.in/textbook/pdf/iemh107.pdf'},
 'school-051': {'reference':'Entrar Mathematics assignment 051','scope':'School circle worksheet Q1–15'},
 'school-021': {'reference':'Entrar Mathematics assignment 021','scope':'School copy of textbook chapter 9, Exercise 9.1'},
 'school-064': {'reference':'Entrar Mathematics assignment 064','scope':'School probability worksheet Q1–10'}
}
records = []
for name, sections, claims, ids in [
 ('circles','5.1–5.8; school Q1, 6–10, 13','RHS chord bisection; distance formula; parallel chords radius 13; same and opposite segment angles',['ncert-5','school-051']),
 ('propositions','Chapter 9 pp 1–7, Exercise 9.1','Converse versus contrapositive; square-factor pairing; Pythagorean converse by SSS; divisibility counterexample',['school-021']),
 ('probability','7.1–7.4; school Q1–10','Finite equally likely outcomes; replacement and nonreplacement; joint versus restricted denominator; observed frequency',['ncert-7','school-064'])
]:
    for page in sorted(published[name]):
        if '\n## New-book review\n' not in page.read_text():
            continue
        records.append({'resourceId':page.stem,'sha256':hashlib.sha256(page.read_bytes()).hexdigest(),'status':'partial-source-review','score':None,'sourceIds':ids,'sectionsReviewed':sections,'claimsReviewed':claims,'limitations':'Targeted claim and example review. The full exercise set, associated question bank and independent classroom validation remain outside this pass.'})
for row in records:
    row['academicStatus'] = row.pop('status')
    row['sourceEvidence'] = [sources[k].get('url') or sources[k]['reference'] for k in row['sourceIds']]
(ROOT / 'docs/qa/academic-excellence/maths-circle-logic-probability-ledger.json').write_text(json.dumps(records, ensure_ascii=False, indent=2) + '\n')
print(f'Updated {len(records)} chapter resources')
