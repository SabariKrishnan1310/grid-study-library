---
id: "grade-9-math-combinatorics-reviewed-grid-academic"
title: "Combinatorics"
subject: "Mathematics"
grade: 9
board: "CBSE"
chapter: 0
kind: "Notes"
---
## Study model

![Study model for Combinatorics](__GRID_BASE__/media/grid-supplement-math-combinatorics.svg)

## Core study guide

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

## Choose the method

For a three-letter code using five distinct letters without repetition, there are 5 × 4 × 3 = 60 ordered codes. For an unordered committee of three from five, divide by 3! to get 10.

## Restrictions

If a code must start with one of two specified letters, count the first choice separately. With five available distinct letters and no repetition, there are 2 × 4 × 3 = 24 such three-letter codes.

## Order changes the count

Choosing a captain and vice-captain from 8 students gives 8 × 7 = 56 ordered choices. Choosing two representatives with identical roles gives 8 × 7 / 2 = 28 unordered pairs.

## Restricted counting

A four-digit code using digits 1–5 without repetition has 5 × 4 × 3 × 2 = 120 possibilities. If the first digit must be 1, there are 4 × 3 × 2 = 24.

## Practice with answer

### How many unordered pairs can be chosen from six objects?

6!/(2!4!) = 15.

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
