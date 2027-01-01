#!/usr/bin/env python3
"""Publish targeted, original advanced mathematics reviews and provenance."""
from pathlib import Path
import hashlib
import json
import math

ROOT = Path(__file__).resolve().parents[2]
CH = ROOT / 'content/chapters'
MEDIA = ROOT / 'public/media/advanced-maths-review'
MEDIA.mkdir(parents=True, exist_ok=True)
BASE = 'https://openstax.org/books/'
refs = {
 'sets': [('OpenStax Contemporary Mathematics §1.4, Set Operations with Two Sets', BASE+'contemporary-mathematics/pages/1-4-set-operations-with-two-sets')],
 'relations': [('OpenStax Precalculus 2e §1.4, Composition of Functions', BASE+'precalculus-2e/pages/1-4-composition-of-functions')],
 'logarithms': [('OpenStax Precalculus 2e §4.3, Logarithmic Functions', BASE+'precalculus-2e/pages/4-3-logarithmic-functions')],
 'combinatorics': [('OpenStax Contemporary Mathematics §7.2, Permutations', BASE+'contemporary-mathematics/pages/7-2-permutations'),('OpenStax Contemporary Mathematics §7.3, Combinations', BASE+'contemporary-mathematics/pages/7-3-combinations')],
 'progressions': [('OpenStax Precalculus 2e §11.2, Arithmetic Sequences', BASE+'precalculus-2e/pages/11-2-arithmetic-sequences'),('OpenStax Precalculus 2e §11.3, Geometric Sequences', BASE+'precalculus-2e/pages/11-3-geometric-sequences'),('Entrar Mathematics assignment 082, Grade 9 sequences and progressions',None)]
}
content = {
'sets': (
"""### Inclusion and exclusion

For finite sets, count the overlap once. In n(A) + n(B), each member of A ∩ B is counted twice, so n(A ∪ B) = n(A) + n(B) − n(A ∩ B). The sets must describe the same population.

In a group of 50, 28 study French, 23 study German and 9 study both. French only = 19, German only = 14, at least one = 42, and neither = 8. Check 19 + 9 + 14 + 8 = 50.

### Why there are 2ⁿ subsets

For each of n distinct elements, choose whether to include it. The two choices for each element give 2 × 2 × … × 2 = 2ⁿ subsets. For {a,b}, the subsets are ∅, {a}, {b}, {a,b}. The empty set is a subset of every set, and the power set of ∅ is {∅}.

### Complements depend on the universe

Let U = {1,2,3,4,5,6}, A = {2,4,6} and B = {4,5,6}. Then Aᶜ = {1,3,5}. By checking membership, an element lies outside A ∪ B exactly when it lies outside both A and B, so (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ.""",
"""### Counting checklist

For finite sets, union = first count + second count − overlap. Neither = universe − union. For n distinct elements, the number of subsets is 2ⁿ. State the universe before finding a complement.""",
"""### Recall

- Union → at least one set.
- Intersection → both sets.
- Complement → outside the set within U.
- Power set → all subsets, including ∅ and the set itself."""
),
'relations': (
"""### A function needs one output for every input

Let A = {1,2,3}, B = {1,4,9,16} and f(x) = x². The relation is {(1,1),(2,4),(3,9)}. The domain is A, the codomain is B, and the range is {1,4,9}. It is one-to-one and not onto B because 16 is unused. Adding (1,4) would make the relation cease to be a function.

### Composition and domains

Let f(x) = x − 1 and g(x) = √x for real x. Then (g ∘ f)(x) = √(x − 1), defined for x ≥ 1. But (f ∘ g)(x) = √x − 1, defined for x ≥ 0. At x = 4 the values are √3 and 1 respectively. Check that the inner output lies in the outer function's domain.

### Inverses require a suitable domain

The function f(x) = x² from all real numbers to nonnegative reals is not one-to-one since f(−2) = f(2). Restrict the domain to x ≥ 0 and it becomes a bijection onto the nonnegative reals. Its inverse is √x. Both f⁻¹(f(x)) = x for x ≥ 0 and f(f⁻¹(y)) = y for y ≥ 0 hold.""",
"""### Function checks

One output per input is required. Range is contained in the codomain. For composition, evaluate the inner function first and check its output is allowed. An inverse on the entire codomain requires a bijection.""",
"""### Recall

- Relation → subset of a Cartesian product.
- Function → exactly one output for each input.
- Range → outputs actually attained.
- Inverse → reverses a bijection."""
),
'logarithms': (
"""### Derive the product law

For b > 0, b ≠ 1 and M,N > 0, write M = bᵘ and N = bᵛ. Then MN = bᵘ⁺ᵛ, so logᵦ(MN) = u + v = logᵦ M + logᵦ N. Division follows from bᵘ/bᵛ = bᵘ⁻ᵛ. These laws do not distribute over addition.

### Solve with the original domain

Solve log₂(x − 2) + log₂(x + 1) = 3. The original domain is x > 2. Combine to obtain (x − 2)(x + 1) = 8, or x² − x − 10 = 0. The candidates are (1 ± √41)/2. Only (1 + √41)/2 > 2 is valid. Substitution into the product gives 8.

### Change of base and direction

If y = logᵦ x, then bʸ = x. Taking logarithms in any valid common base gives y log b = log x and y = log x / log b. A base between 0 and 1 gives a decreasing logarithm. For example log₁/₂(1/8) = 3 since (1/2)³ = 1/8.""",
"""### Domain checklist

Require b > 0, b ≠ 1 and each argument > 0. Products become sums and quotients become differences. Solve the resulting equation, then reject candidates outside the original domain.""",
"""### Recall

- logᵦ 1 = 0 and logᵦ b = 1.
- logᵦ(MN) = logᵦ M + logᵦ N for positive M,N.
- logᵦ x = y means bʸ = x.
- A logarithm of a sum has no general sum law."""
),
'combinatorics': (
"""### Why order matters

For n distinct objects, an ordered selection of r without replacement has n(n−1)…(n−r+1) = n!/(n−r)! possibilities, for 0 ≤ r ≤ n. An unordered group appears r! times in this count, so its count is n!/[r!(n−r)!]. The empty selection has one outcome and 0! = 1.

### Restrict by cases

A committee of 3 is chosen from 5 students in class A and 4 in class B. Exactly two from A gives C(5,2) × C(4,1) = 40. At least two from A also includes all three from A, giving 40 + C(5,3) = 50. These cases are disjoint.

### Repeated objects

The letters in LEVEL have two Ls, two Es and one V. Labelling all five letters first gives 5! arrangements. Exchanging the two L labels or the two E labels leaves the visible word unchanged. Divide by 2!2! to obtain 30 distinct arrangements.""",
"""### Method check

Without replacement, ordered selections use n!/(n−r)!. Unordered selections divide by r!. For repeated identical objects, divide by the factorial of each multiplicity. Add disjoint cases.""",
"""### Recall

- Ordered → permutation.
- Unordered → combination.
- Repeated identical objects → divide out duplicate labels.
- At least → include every qualifying disjoint case."""
),
'progressions': (
"""### Derive arithmetic sums

For an arithmetic progression with first term a and difference d, aₙ = a + (n−1)d. Write Sₙ once forwards and once backwards. Each of the n aligned pairs sums to 2a + (n−1)d, so 2Sₙ = n[2a + (n−1)d].

For 7, 11, 15, … the 20th term is 7 + 19 × 4 = 83. The first 20 terms sum to 20(7 + 83)/2 = 900.

### Derive geometric sums

Let Sₙ = a + ar + … + arⁿ⁻¹. Subtract rSₙ from Sₙ to obtain (1−r)Sₙ = a(1−rⁿ). For r ≠ 1, divide by 1−r. For r = 1, Sₙ = na.

For 12, 6, 3, …, r = 1/2. The sixth term is 12(1/2)⁵ = 3/8. The sum of the first six terms is 12[1−(1/2)⁶]/[1−1/2] = 189/8. Direct addition confirms it.

### A rule needs evidence

The list 1, 4, 9, 16 suggests n², but a finite list alone does not determine a unique continuation. The rule n² + (n−1)(n−2)(n−3)(n−4) gives the same first four terms and a different fifth term. State the assumed rule and check it against the given terms.""",
"""### Sequence checks

Arithmetic uses a fixed difference and aₙ = a + (n−1)d. Geometric uses a fixed multiplier and aₙ = arⁿ⁻¹. The geometric sum formula needs a separate r = 1 case. Check the first term and the index.""",
"""### Recall

- Arithmetic → add the common difference.
- Geometric → multiply by the common ratio.
- Arithmetic sum → n(first + last)/2.
- Geometric sum → a(1−rⁿ)/(1−r) for r ≠ 1."""
)
}

figures = {
 'sets': """<rect x="14" y="15" width="452" height="220" rx="12" fill="#f4f7fc" stroke="#526579"/>
<circle cx="180" cy="120" r="79" fill="#83b5e7" fill-opacity=".65" stroke="#21588f" stroke-width="2"/>
<circle cx="280" cy="120" r="79" fill="#76c9b9" fill-opacity=".65" stroke="#176e64" stroke-width="2"/>
<g text-anchor="middle"><text x="148" y="75">French</text><text x="313" y="75">German</text><text x="139" y="125">19</text><text x="230" y="125">9</text><text x="322" y="125">14</text><text x="417" y="205">8</text></g><text x="27" y="39">U = 50</text>""",
 'relations': """<g fill="#d7e9fc" stroke="#21588f" stroke-width="2"><rect x="43" y="45" width="110" height="170" rx="12"/><rect x="323" y="45" width="110" height="170" rx="12"/></g>
<g stroke="#21588f" stroke-width="2.5" fill="none"><path d="M153 78L319 78 l-8 -5 m8 5 l-8 5"/><path d="M153 128L319 119 l-8 -5 m8 5 l-8 6"/><path d="M153 178L319 160 l-8 -4 m8 4 l-7 6"/></g>
<g text-anchor="middle"><text x="98" y="32">Domain A</text><text x="378" y="32">Codomain B</text><text x="98" y="84">1</text><text x="98" y="134">2</text><text x="98" y="184">3</text><text x="378" y="84">1</text><text x="378" y="125">4</text><text x="378" y="166">9</text><text x="378" y="201">16</text><text x="238" y="239">f(x) = x²</text></g>""",
 'logarithms': """<g stroke="#a3afbd" stroke-width="1"><path d="M60 180H440 M60 140H440 M60 100H440 M60 60H440 M100 20V220 M140 20V220 M220 20V220 M380 20V220"/></g>
<path d="M60 20V220H440" fill="none" stroke="#273b50" stroke-width="2"/>
<polyline points="80,180 100,140 140,100 220,60 380,20" fill="none" stroke="#21588f" stroke-width="3"/>
<g fill="#21588f"><circle cx="80" cy="180" r="4"/><circle cx="100" cy="140" r="4"/><circle cx="140" cy="100" r="4"/><circle cx="220" cy="60" r="4"/><circle cx="380" cy="20" r="4"/></g>
<g font-size="13"><text x="66" y="199">½</text><text x="96" y="237">1</text><text x="136" y="237">2</text><text x="216" y="237">4</text><text x="376" y="237">8</text><text x="42" y="185">−1</text><text x="42" y="145">0</text><text x="42" y="105">1</text><text x="42" y="65">2</text><text x="42" y="25">3</text><text x="272" y="88">y = log₂ x</text><text x="446" y="221">x</text></g>""",
 'combinatorics': """<g fill="#d7e9fc" stroke="#21588f" stroke-width="2"><rect x="20" y="78" width="100" height="58" rx="8"/><rect x="180" y="26" width="120" height="54" rx="8"/><rect x="180" y="139" width="120" height="54" rx="8"/><rect x="348" y="78" width="112" height="58" rx="8"/></g>
<g stroke="#21588f" stroke-width="2" fill="none"><path d="M120 98L180 53 M120 116L180 166 M300 53L348 98 M300 166L348 116"/></g>
<g text-anchor="middle"><text x="70" y="100">Committee</text><text x="70" y="120">of 3</text><text x="240" y="48">2 from A</text><text x="240" y="68">40 ways</text><text x="240" y="161">3 from A</text><text x="240" y="181">10 ways</text><text x="404" y="100">At least 2</text><text x="404" y="120">50 ways</text></g>""",
 'progressions': """<g stroke="#a3afbd" stroke-width="1"><path d="M50 190H440 M50 150H440 M50 110H440 M50 70H440 M50 30H440"/></g>
<path d="M50 20V210H440" fill="none" stroke="#273b50" stroke-width="2"/>
<g fill="#21588f"><circle cx="120" cy="190" r="5"/><circle cx="200" cy="170" r="5"/><circle cx="280" cy="150" r="5"/><circle cx="360" cy="130" r="5"/></g>
<g fill="#168477"><circle cx="120" cy="190" r="3"/><circle cx="200" cy="170" r="3"/><circle cx="280" cy="130" r="5"/><circle cx="360" cy="50" r="5"/></g>
<g font-size="13"><text x="20" y="194">2</text><text x="20" y="154">6</text><text x="14" y="114">10</text><text x="14" y="74">14</text><text x="14" y="34">18</text><text x="116" y="227">1</text><text x="196" y="227">2</text><text x="276" y="227">3</text><text x="356" y="227">4</text><text x="390" y="153" fill="#21588f">+2</text><text x="390" y="50" fill="#168477">×2</text></g>"""
}
# Graph coordinates are scaled independently on each axis. Points are discrete terms.
for name, body in figures.items():
    if name == 'logarithms':
        points = ' '.join(f'{60+40*x:.2f},{140-40*math.log2(x):.2f}' for x in (0.5 * 16**(i/160) for i in range(161)))
        body = body.replace('80,180 100,140 140,100 220,60 380,20', points)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 250" role="img" aria-labelledby="title"><title id="title">{name.capitalize()} worked mathematical model</title><rect width="480" height="250" rx="12" fill="#f4f7fc"/><g font-family="sans-serif" font-size="16" fill="#182d49">{body}</g></svg>\n'
    (MEDIA / (name+'.svg')).write_text(svg)

records = []
for name, tiers in content.items():
    guided = {'sets':'sets','relations':'relations-functions','logarithms':'logarithms','combinatorics':'combinatorics','progressions':'advanced-progressions'}[name]
    source = '## Source references\n\n' + '\n'.join('- '+(f'[{title}]({url})' if url else title) for title,url in refs[name]) + '\n\nThese references support mathematical concepts. The school sequence worksheet concerns the regular Grade 9 course and supports overlapping sequence concepts only. The advanced course syllabus has not been independently established.'
    folder = ROOT / f'content/editions/grade-9-math-{name}-reviewed'
    manifest = json.loads((folder/'manifest.json').read_text())
    manifest['sources'] = [{'reference':title, **({'url':url} if url else {})} for title,url in refs[name]]
    (folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    for tier, addition in zip(('academic','revision','recall'),tiers):
        paths = [CH/f'grade-9-math-{name}-reviewed-grid-{tier}.md', CH/f'grade-9-{guided}-study-grid-{tier}.md']
        for page in paths:
            if not page.exists():
                raise FileNotFoundError(page)
            body = page.read_text().split('\n## Advanced mathematics review')[0].split('\n## Source references')[0].rstrip()
            figure = f'\n\n![{name.capitalize()} worked mathematical model](__GRID_BASE__/media/advanced-maths-review/{name}.svg)' if tier=='academic' else ''
            page.write_text(body+'\n\n## Advanced mathematics review\n\n'+addition+figure+'\n\n'+source+'\n')
            records.append({'resourceId':page.stem,'sha256':hashlib.sha256(page.read_bytes()).hexdigest(),'score':None,'academicStatus':'partial-source-review','sourceIds':[f'{name}-{i+1}' for i in range(len(refs[name]))], 'sourceEvidence':[url or title for title,url in refs[name]],'sectionsReviewed':f'{name}: targeted definitions, worked examples and tier summary','claimsReviewed': {'sets':'Inclusion-exclusion; power-set counting; complement relative to U','relations':'Domain, codomain, range; composition domains; inverse restrictions','logarithms':'Product and quotient laws from exponents; domain filtering; change of base','combinatorics':'Permutation and combination derivation; disjoint cases; repeated letters','progressions':'Arithmetic and geometric sum derivations; r=1; nonunique finite patterns'}[name], 'limitations':'Conceptual review against the listed references. The school advanced-course syllabus and full question-bank coverage remain unverified.'})
(ROOT/'docs/qa/academic-excellence/advanced-maths-review-ledger.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
print(f'Published {len(records)} reviewed chapter resources')
