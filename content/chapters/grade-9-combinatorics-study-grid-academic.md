---
id: "grade-9-combinatorics-study-grid-academic"
title: "Combinatorics"
grade: 9
board: "CBSE"
subject: "Advanced Mathematics"
chapter: 5
kind: "Notes"
---

## GRID Academic Edition

<figure><img src="__GRID_BASE__/media/grade-9-combinatorics-study.svg" alt="Combinatorics concept map showing related study topics" /><figcaption>Concept map · Combinatorics</figcaption></figure>

## Counting principle

If a first choice has m possibilities and each leads to n second choices, the two-stage process has mn outcomes. Add counts for disjoint cases.

## Permutations

An ordered selection of r distinct objects from n is n!/(n−r)!. A full arrangement has n! possibilities. Repetition changes the count.

## Combinations

An unordered selection of r from n is n!/[r!(n−r)!]. Each selected group has r! possible orders.

## Restrictions

Separate cases or count all possibilities and subtract forbidden ones. Define the objects and check whether cases overlap.

## Worked application

**How many ways can 3 students be chosen from 8?**

8!/(3!5!) = 56.

## Check your understanding

- Explain counting principle in your own words. Use the section above to check your explanation.
- Explain permutations in your own words. Use the section above to check your explanation.
- Explain combinations in your own words. Use the section above to check your explanation.
- Explain restrictions in your own words. Use the section above to check your explanation.

## Ordered and unordered choices

From 8 students, a captain and vice-captain can be chosen in 8 × 7 = 56 ways. An unordered pair can be chosen in 56/2 = 28 ways because each pair was counted in both orders. With repetition allowed, a two-position code from 8 symbols has 8² choices.

## Source and scope

Annual examination portion · Advanced Mathematics Ch 5; original foundation exercises. Explanations and examples are original study aids. Check class worksheets for additional prescribed details.

## Advanced mathematics review

### Why order matters

For n distinct objects, an ordered selection of r without replacement has n(n−1)…(n−r+1) = n!/(n−r)! possibilities, for 0 ≤ r ≤ n. An unordered group appears r! times in this count, so its count is n!/[r!(n−r)!]. The empty selection has one outcome and 0! = 1.

### Restrict by cases

A committee of 3 is chosen from 5 students in class A and 4 in class B. Exactly two from A gives C(5,2) × C(4,1) = 40. At least two from A also includes all three from A, giving 40 + C(5,3) = 50. These cases are disjoint.

### Repeated objects

The letters in LEVEL have two Ls, two Es and one V. Labelling all five letters first gives 5! arrangements. Exchanging the two L labels or the two E labels leaves the visible word unchanged. Divide by 2!2! to obtain 30 distinct arrangements.

![Combinatorics worked mathematical model](__GRID_BASE__/media/advanced-maths-review/combinatorics.svg)

## Source references

- [OpenStax Contemporary Mathematics §7.2, Permutations](https://openstax.org/books/contemporary-mathematics/pages/7-2-permutations)
- [OpenStax Contemporary Mathematics §7.3, Combinations](https://openstax.org/books/contemporary-mathematics/pages/7-3-combinations)

These references support mathematical concepts. The school sequence worksheet concerns the regular Grade 9 course and supports overlapping sequence concepts only. The advanced course syllabus has not been independently established.
