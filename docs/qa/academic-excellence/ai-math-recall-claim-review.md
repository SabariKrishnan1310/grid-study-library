# AI mathematics recall claim review

Resource grade-9-ai-math-reviewed-grid-recall. Review used the current Markdown and the five units emitted by the exported reviewUnits function in scripts/content/review-packet.mjs. The CLI rejected stale inventory, so hashes were calculated directly from the current file using the same SHA-256 and unit tokenizer. Source SHA-256 199571cf3b9cb59cdcd65f5ab3080e9fbd3b6e1cdb44563d1ec26df5e440f3f5.

## Sources

- CBSE Class IX Artificial Intelligence 2026–27, Unit 3 pp. 8–9, https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf . Lists numerical and picture patterns, statistics, linear algebra, probability, calculus and applications.
- Entrar assignment 260, Class IX AI Facilitator Handbook §§3.1–3.3. Section 3.1 lists the four mathematical tools and examples, §3.2 defines statistics and tabulation, §3.3 introduces likelihood and equally likely examples.
- OpenStax Introductory Statistics 2e §2.5, https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data . Arithmetic mean and sorted median, including even counts.
- OpenStax Introductory Statistics 2e §3.1, https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology . Events, equally likely outcomes and complements.
- OpenStax Algebra and Trigonometry 2e §11.5, https://openstax.org/books/algebra-and-trigonometry-2e/pages/11-5-matrices-and-matrix-operations . Matrices as rectangular arrays and operations on them.
- OpenStax Calculus Volume 1 §3.4, https://openstax.org/books/calculus-volume-1/pages/3-4-derivatives-as-rates-of-change . Rates of change.
- Local SVG public/media/grid-ai-math.svg, inspected directly for its labels and values.

## Unit 1 — visual model
SHA-256 ee25d4cfa5a04e9d38a1ff14c00ecabb971e733ebc0f32cee8d6060e1cdfce63
The image labels 1, 2, 4, 5. Their sum is 12, mean 12/4 = 3, and median (2+4)/2 = 3. The updated alt text identifies these values and both statistics. OpenStax §2.5 supports the calculations. The values are original illustration data.

## Unit 2 — recall checklist
SHA-256 4ef75d8bd5b23a8b95532a0fe7d9c66f006fc26d7aef01599b7416e90659a326
Each item was checked independently.
1. Pattern: a rule should be tested against the given terms or images. CBSE Unit 3 and handbook §3.1 include number and image patterns. Number, shape, position and rotation are possible features, not a claim that every pattern uses all four.
2. Statistics: summarising observations is a core use. Samples and units affect interpretation. Handbook §3.2 and OpenStax §2.5 support the description.
3. Probability: likelihood quantifies uncertainty for a specified experiment. Handbook §3.3 and OpenStax §3.1 support it.
4. Linear algebra: vectors and matrices represent arrays and linear transformations act on them. CBSE Unit 3 and handbook §3.1 introduce linear algebra; the array description is a standard introductory example.
5. Calculus: studies change, including derivatives used in model training. Handbook §3.1 discusses training and improvement; OpenStax Calculus §3.4 explains rates of change. This is an introductory description.
6. Arithmetic mean: sum divided by count for a nonempty numerical data set. OpenStax §2.5.
7. Median: sort first; for even n take the arithmetic mean of positions n/2 and n/2+1 using one-based indexing. OpenStax §2.5.
8. Mode: a value with highest frequency. A tie can give multiple modes. No unique mode is guaranteed. The statement is consistent with standard descriptive statistics.
9. Range: maximum minus minimum for nonempty numerical data. For 1,2,4,5 this is 5−1 = 4.
10. Complement: E and its complement partition the sample space; their probabilities sum to 1. Thus P(not E) = 1−P(E). OpenStax §3.1.
11. Equally likely: favourable count divided by total count applies to a finite equally likely sample space. Counting alone is insufficient for unequal probabilities. OpenStax §3.1.
12. Experimental frequency: observed relative frequency is based on trials and can differ from a model's theoretical probability in finite samples. Handbook §3.3 and OpenStax §3.1 give the probability context. For 18 heads in 30 fair-coin tosses, 18/30 = 0.6, compared with theoretical 1/2.

## Unit 3 — retrieval question
SHA-256 d5f853a70db047b87694568b62f83d8cd46fd32ab176824e0c4fe3d74d375102
The bag contains 1+2+1 = 4 individual marbles. The question asks for the blue event, and unit 4 explicitly supplies the equal-likelihood condition. This condition is necessary for the simple count ratio.

## Unit 4 — retrieval answer
SHA-256 3eebf33d676795de0a750f559c1ea463521cf54d80f3f9eb6875a647efbf35bb
Two of four equally likely individual marbles are blue, so 2/4 = 1/2. The three colours are not equally likely. OpenStax §3.1 supports the counting rule.

## Unit 5 — source references
SHA-256 743f4bd05d7a5225f4b0b0cd4df60609bf6becf38798cb112ab61bfaf5743c2b
The CBSE PDF link resolves to the 2026–27 Class IX curriculum and Unit 3. The handbook exists in the school archive as assignment 260 and contains Unit 3.1. GRID original examples and the local SVG were inspected as described above. The handbook's statistics and probability sections are 3.2–3.3, which provide more direct support for those claims than the listed §3.1 alone.

## Limits

No independent classroom assessment or browser rendering test is implied. The definitions assume nonempty datasets where required and a finite equally likely sample space for count ratios. A few broad summaries compress nuances. In particular, calculus is wider than change and linear algebra wider than arrays. The content supports introductory recall. Source list does not by itself prove full curriculum coverage. Recheck hashes after any edits.
