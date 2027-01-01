---
id: "grade-9-maths-probability-reviewed-grid-academic"
title: "The Mathematics of Maybe: Introduction to Probability"
subject: "Mathematics"
grade: 9
board: "CBSE"
chapter: 7
kind: "Notes"
---
## Visual model

![Five equally likely counters, three red and two blue, with probabilities 3/5 and 2/5](__GRID_BASE__/media/grid-maths-probability.svg)

## Chance and evidence

Probability measures how likely an event is. In a random experiment, possible outcomes can be described even when the next result is unknown. A trial is one performance of the experiment. A judgement about tomorrow's weather may be subjective. A model or repeated observations can give a more objective estimate.

On the probability scale, 0 means impossible, 1 means certain and 1/2 means an even chance. A probability of 0.75 is 75%, and the event is more likely than its complement. A value above 1 or below 0 is invalid.

## Sample spaces and events

A sample space S contains every possible outcome once. An event E is a subset of S. The size n(S) counts outcomes, and n(E) counts favourable outcomes. For a fair six-sided die, S = {1, 2, 3, 4, 5, 6}. The event of rolling a multiple of 3 is E = {3, 6}.

For a finite sample space of equally likely outcomes, P(E) = n(E)/n(S). Thus P(multiple of 3) = 2/6 = 1/3. The complement contains the other four outcomes, so P(not a multiple of 3) = 1 − 1/3 = 2/3. Checking that the two probabilities sum to 1 catches many counting errors.

## Experimental and theoretical probability

Experimental probability is the number of observed occurrences divided by the number of trials. If a die lands on 3 in 12 of 60 rolls, the observed frequency is 12/60 = 0.2. For a fair die, the theoretical probability of 3 is 1/6. These values can differ. The Law of Large Numbers explains why, under suitable independent repeated trials, relative frequency tends towards the theoretical probability. A finite set of trials need not match it exactly.

Counting colours can be misleading. A bag with two blue counters and one red counter has two colours, but a random draw gives P(blue) = 2/3 when each counter is equally likely. Do not assign 1/2 to each colour without a reason.

## Using a sample

A population is the whole group of interest. A sample is the part observed. If 18 of 60 randomly selected students travel by bicycle, the observed proportion is 18/60 = 0.3. This estimates the population proportion when the sample represents the population. For a school of 400 students, 0.3 × 400 = 120 is an estimate, not a count of actual cyclists.

Ask how the sample was selected. Surveying only students near the bicycle racks can overrepresent cyclists. A large biased sample can still give a poor estimate.

## Successive trials and trees

A tree diagram lists the possible branches at each stage. For two independent fair coin tosses, the ordered outcomes HH, HT, TH and TT each have probability 1/4. Exactly one head occurs in HT and TH, giving 2/4 = 1/2. At least one head also includes HH, giving 3/4.

When branches are not equally likely, multiply probabilities along a path and add the probabilities of distinct paths in the event. A bag has two blue counters and one red counter. Draw twice with replacement and mix between draws. The probability of blue then red is (2/3) × (1/3) = 2/9. The probability of one of each is 2/9 + 2/9 = 4/9. Without replacement, the second draw's probabilities change.

## Read a frequency table

A survey records how 40 students travel to school.

| Method | Walk | Bus | Cycle | Other |
| --- | --- | --- | --- | --- |
| Students | 12 | 16 | 8 | 4 |

If one of the 40 students is selected uniformly, P(bus) = 16/40 = 0.4 and P(not bus) = 24/40 = 0.6. These are exact probabilities for the stated selection from the surveyed group. Generalising to all students requires evidence that the group represents the school.

The diagram uses B for blue and R for red.

![Tree showing the four weighted paths for two draws with replacement](__GRID_BASE__/media/grid-maths-probability-tree.svg)

## Count and interpret school-style problems

Two-digit numbers ending in 6 are 16, 26, 36, 46, 56, 66, 76, 86 and 96. If each is equally likely, the numbers divisible by 4 are 16, 36, 56, 76 and 96. The probability is 5/9. Do not include 06, which is not a two-digit number.

For two bags containing 1, 3, 5, 7 and 2, 4, 6 respectively, draw one card independently from each. A tree has four first branches of probability 1/4, each followed by three branches of probability 1/3. The 12 ordered pairs each have probability 1/12. The sum is 9 for (3, 6), (5, 4) and (7, 2), giving 3/12 = 1/4.

![All twelve two-bag outcomes, with pairs summing to 9 highlighted](__GRID_BASE__/media/grid-maths-two-bag-tree.svg)

A two-way table gives counts for two characteristics at once. Use the whole table as the denominator when selecting from all respondents.

| Age group | Private car | Train | Aeroplane | Bus |
| --- | ---: | ---: | ---: | ---: |
| Under 30 | 150 | 250 | 300 | 100 |
| 30–50 | 350 | 200 | 150 | 100 |
| Over 50 | 100 | 180 | 20 | 100 |

The table contains 2,000 people. Aeroplane preference is (300 + 150 + 20)/2,000 = 47/200. Over 50 and train is 180/2,000 = 9/100. Under 30 and not private car is (250 + 300 + 100)/2,000 = 13/40. These are joint events in the stated survey, with no assumption of independence.

## Check and explain

**A fair coin has landed heads five times. Is tails now due?**

No. If the next toss is independent and fair, P(tails) remains 1/2. A past run does not change the next toss.

**A fair die is rolled. Find P(number greater than 4).**

The favourable outcomes are 5 and 6. Therefore P = 2/6 = 1/3.

## New-book review

### When the second draw changes

A bag contains two blue counters and one red counter. Draw twice without replacement, choosing each remaining counter uniformly. P(blue then red) = (2/3)(1/2) = 1/3. P(red then blue) = (1/3)(2/2) = 1/3. These paths are disjoint, so P(one of each) = 2/3. The chance of two blues is (2/3)(1/2) = 1/3. The three possible colour sequences have total probability 1.

With replacement and mixing, P(one of each) is 4/9. State the replacement rule before multiplying. The difference comes from the changed contents of the bag.

### Compare evidence with a model

![Observed and model probabilities on a common scale](__GRID_BASE__/media/maths-circle-logic-reviewed/probability.svg)

A coin produces 18 heads in 30 tosses. The observed proportion is 0.6. A fair-coin model predicts 0.5 for each independent toss. A difference in a small sample is possible even for a fair coin. Repeat under comparable conditions before making a stronger judgement.

### Choose the correct denominator

In the travel table, 180 of 2,000 people are over 50 and prefer train, so the joint probability is 180/2,000 = 0.09. If selection is restricted to the over-50 group, the denominator is 100 + 180 + 20 + 100 = 400, giving 180/400 = 0.45. Identify the population from which the person is selected.

![Probability teaching model](__GRID_BASE__/media/maths-circle-logic-reviewed/probability.svg)

## Source references

- [NCERT Ganita Manjari, Grade 9 Part I, Chapter 7, sections 7.1–7.4](https://ncert.nic.in/textbook/pdf/iemh107.pdf)
- Entrar Mathematics assignment 064
- GRID original examples and diagram
