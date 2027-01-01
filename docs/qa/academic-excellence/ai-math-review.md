# Mathematics for AI review

## Scope and sources

Compared the two GRID chapter families and their three editions against the
CBSE Class IX Artificial Intelligence curriculum, Unit 3, page 8, and the
supplied Class IX facilitator material, Unit 3.1. The curriculum specifies
patterns, uses of mathematics, statistics, probability and real-world
applications. The supplied Unit 3.1 extract introduces the four mathematical
tools and the measures of centre. The examples below are GRID-authored.

## Claim and example checks

| Topic | Check |
| --- | --- |
| Patterns | Adding 4 to 3, 7, 11, 15 gives 19. The text explains the assumption and the limits of a finite sequence. Picture analogies identify the feature being transformed. |
| Mathematical tools | Statistics summarises observations, probability describes uncertainty, linear algebra represents arrays and systems of equations, and calculus studies change. The pencil example gives p = 4 and e = 2, satisfying both equations. |
| Statistics | Travel values total 60, giving mean 12, median 10, mode 10 and range 15. Replacing 20 with 70 gives total 110, mean 22 and unchanged median 10. Book counts total 25, giving mean 5, median 4 and range 7. Replacing 9 with 19 gives mean 7 and range 17. |
| Probability | With four equally likely marbles, two blue gives 1/2. For eight equally likely sectors, three A gives 3/8 and the complement 5/8. A fair die has six outcomes, three even. Eighteen heads in 30 trials gives observed frequency 0.6. |
| Applications | Forecasts express uncertainty. Sampling and representative testing matter when interpreting AI predictions. The text distinguishes theoretical probabilities from observed frequencies. |
| Questions | The MCQ has one correct option, 1/2. The written response requires two means, the median and an explanation of the outlier effect. The supplied rubric checks all three. |
| Visuals | The main diagram shows 1, 2, 4, 5 with mean and median 3. The study diagram shows the book-count mean and the spinner probabilities. Both include text alternatives. |

A second reviewer checked the six editions, calculations and linked questions.
The initial review found gaps in event examples and linear algebra coverage.
The text was expanded and rechecked. The study diagram was replaced with a
specific, labelled example. Automated arithmetic checks are in
`tests/ai-math-content.test.mjs`.

## Limits

This is a scoped academic comparison. It does not certify all 30 dimensions or
all other chapters. Browser, accessibility and export evidence must be linked
to the current build before any full scorecard can be issued.
