# Independent targeted mathematics and science review

Scope: read-only review of selected resources in /dev/shm/grid-work. Inspected chapter text, linked question keys, local school PDFs and selected images. Compared AI material with the CBSE Class IX 2026–27 curriculum and Python documentation. This is selected-claim review, with no project edits.

## Findings requiring attention

- P2 · grade-9-ai-math-reviewed-grid-recall has front matter `kind: "Revision"` although its body is a recall checklist. Check the resource-kind convention against other recall pages and set to the intended kind if the index uses this field.
- P2 · grade-9-ai-math-reviewed-grid-academic and its revision/recall use grid-ai-math.svg with alt text describing a link between summarising data, uncertainty and interpreting predictions. The SVG displays values 1, 2, 4, 5 and their mean and median. Describe those quantities in the alt text, or supply a matching model. The study-grid SVG has a different dataset.
- Evidence gap · physics-review-ledger.json states comparison with NCERT motion, force, work/energy and sound outcomes. Visible chapter source lists identify school handouts and images, without the exact NCERT edition or pages. Add precise edition and section evidence if the claim is retained. The school handout checks below establish selected claims, not full textbook alignment.
- Scope gap · The six-program Python workbook is valid practice. CBSE 2026–27 curriculum p. 3 Part C specifies a minimum of 15 programs for the practical file. Avoid presenting this workbook alone as a complete practical file. The chapter explicitly assumes valid integer inputs.

## Selected claim checks

### grade-9-ai-math-reviewed-grid-academic / revision / recall
Source [CBSE Class IX AI 2026–27, Unit 3, pp. 8–9](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf), plus Entrar assignment 260 facilitator handbook. The curriculum lists number/image patterns, statistics, linear algebra, probability, calculus and real-world statistics applications. Academic text covers these at introductory depth. This does not establish completion of every recommended activity.
- Six items costing ₹44 with ₹10 pencils and ₹2 erasers: p + e = 6, 10p + 2e = 44 gives p = 4 and e = 2. Substitution returns 44.
- Frequency table has 1+2+1+1+0 = 5 observations, sum 60, mean 12, median 10, range 15. Replacing 20 by 70 gives sum 110, mean 22, median 10. The linked written response and rubric match.
- grid-ai-math-mcq has two blue of four equally likely individual marbles, hence 1/2, uniquely among the options. grid-ai-math-written is correct as above.
- SVG grid-ai-math.svg shows values summing to 12, mean 3 and median (2+4)/2 = 3. The study SVG depicts counts 2,4,4,6,9 (sum 25, mean 5) and 3/8 spinner probability.

### grade-9-ai-practical-study-grid-academic
Source [Python 3 built-ins](https://docs.python.org/3/library/functions.html) and [control flow](https://docs.python.org/3/tutorial/controlflow.html). CBSE p. 3 specifies input/output, variables, operators, conditions and lists. The workbook covers these at sample level.
- int(input()) on 12 and 8 gives 20, while string concatenation gives 128.
- The mark classifier tests out-of-range before pass. 0 gives Review, 50 gives Pass, 101 gives Invalid.
- range(1,6) yields 1–5, sum 15. Countdown from 3 prints 3,2,1; starting at 0 prints nothing.
- The listed marks sum to 45, divided by 3 gives 15.0. The length guard prevents zero division. Modulo 2 gives remainder 1 for 7 and 0 for 0.

### grade-9-physics-motion-reviewed-grid-academic
Source Entrar Physics 248, Grade 9 Motion notes, opening definitions and graph sections. Inspected velocity–time figure and linked question pair in science-questions.ts.
- Rectangle ut plus triangle (v−u)t/2 gives ut + at²/2 under constant acceleration. Figure has positive u and v; text separately states signed area for negative velocity.
- 60 m east plus 20 m west gives distance 80 m, displacement 40 m east. In 20 s averages are 4 m/s and 2 m/s east.
- Braking from 20 m/s at −4 m/s² gives t = 5 s and s = 50 m. Reaction distance is excluded explicitly.
- MCQ 4 + 3×2 = 10 m/s. Written response agrees with the directional calculation.

### grade-9-physics-force-reviewed-grid-academic
Source Entrar Physics 177, Force laws of motion. Inspected free-body image and [Wikimedia file description](https://commons.wikimedia.org/wiki/File:Free_body_diagram.png).
- Weight points vertically down, normal perpendicular to the plane, friction uphill in this resting case. Text limits friction direction to the tendency to slide.
- Net 18−6 = 12 N on 4 kg gives 3 m/s². For 2 kg at 3 m/s brought to rest in 0.5 s, Δp = −6 kg·m/s and average force −12 N.
- Sticking 2 kg at 3 m/s to stationary 1 kg yields 2 m/s if external impulse is negligible. Kinetic energy need not be conserved. MCQ 14−5 N on 3 kg gives 3 m/s² forward.

### grade-9-physics-work-energy-reviewed-grid-academic
Source Entrar Physics 094, chapter extract §§7.1–7.6, especially 7.6.1–7.6.3. Inspected lever.png against the three classes described.
- Figure puts fulcrum between effort and load for class I, load between for II, and effort between for III.
- Work 200 N × 2 m = 400 J and average useful power 400/5 = 80 W. Ideal lever moment balance 200×0.2 = 50×0.8 = 40 N·m. Efficiency 90/120 = 75%.
- A 2 kg object from 2 to 4 m/s changes kinetic energy by 1/2×2×(16−4) = 12 J. Linked lifting MCQ 150 N × 3 m = 450 J.

### grade-9-physics-sound-reviewed-grid-academic
Source Entrar Physics 057, Sound notes pp. 1–2, and [OpenStax University Physics Volume 1 §17.1](https://openstax.org/books/university-physics-volume-1/pages/17-1-sound-waves). Inspected the sourced compression/rarefaction image.
- Image shows alternating crowded and spread-out regions. Text identifies longitudinal particle motion and distinguishes pressure graphs from particle trajectories.
- f = 50 Hz gives T = 0.02 s; at 340 m/s, λ = 6.8 m. For echo time 0.4 s, distance = 340×0.4/2 = 68 m. SONAR example 1500×0.8/2 = 600 m uses an assumed water speed.
- Linked echo MCQ and vacuum explanation match the lesson. The hearing range is approximate as stated.

### grade-9-chemistry-atom-reviewed-grid-academic
Source Entrar Chemistry 158, Structure of Atom, and [NCERT Grade 9 Phase I syllabus](https://ncert.nic.in/pdf/announcement/Syllabus_Secondary_Stage_Phase_I_Grade_9_Part_2.pdf), Structure of an Atom. Inspected the historical-model illustration and its [CC BY 3.0 license page](https://commons.wikimedia.org/wiki/File:Evolution_of_atomic_models_infographic.svg).
- For Al³⁺ with A = 27, Z = 13, counts are 13 protons, 14 neutrons and 10 electrons. For Cl⁻ with Z = 17, 18 electrons. Both preserve proton number.
- Cl-35 and Cl-37 have 18 and 20 neutrons. Ar-40 and Ca-40 have equal mass number and different proton number.
- Weighted mean 0.75×35 + 0.25×37 = 35.5 u using mass numbers as approximations. The chapter labels this simplification.
- The image represents schematic historical models. Text explains modern electrons do not follow fixed planetary paths. The cited license matches the Commons page.

## Limitations

Targeted check of selected academic claims, worked examples, question pairs and diagrams. I did not independently inspect every question, source page, revision/recall variant, print output or browser accessibility. Direct access to several NCERT textbook URLs through the web tool failed, so physics checks rely on the school handouts and independently verified scientific reasoning. No numeric completeness score is warranted.
