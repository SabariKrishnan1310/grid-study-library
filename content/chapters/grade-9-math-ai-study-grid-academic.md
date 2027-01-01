---
id: "grade-9-math-ai-study-grid-academic"
title: "Math for AI · Statistics and Probability"
grade: 9
board: "CBSE"
subject: "Artificial Intelligence"
chapter: 3
kind: "Notes"
---
## Study model

![Math for AI model showing the sample mean and the probability of a spinner outcome](__GRID_BASE__/media/grid-ai-math-study.svg)

## Read data before making a prediction

A school records the number of books borrowed each day. The values 2, 4, 4, 6, 9 describe five days, not five students. Always identify what one observation represents. A table can show each value and its frequency. Check missing days and whether holidays were included before comparing weeks.

| Books | 2 | 4 | 6 | 9 |
| --- | --- | --- | --- | --- |
| Days | 1 | 2 | 1 | 1 |

## Compare centre and spread

Add all five observations, including the repeated 4. The mean is (2 + 4 + 4 + 6 + 9)/5 = 5. The median is the third sorted value, 4. The mode is 4 and the range is 9 − 2 = 7. For the four values 2, 4, 6, 8, the median is (4 + 6)/2 = 5.

If 9 becomes 19, the mean becomes 35/5 = 7 and the range becomes 17. The median remains 4. A single summary can hide variation, so examine the spread and the original observations.

## Work with uncertainty

A spinner has eight equal sectors, three marked A and five marked B. Assuming a fair spin, P(A) = 3/8 and P(not A) = 5/8. Equal sector sizes alone do not guarantee a physical spinner is fair. In 40 spins, 12 results of A give an observed frequency of 12/40 = 0.3. This is an estimate from trials, while 3/8 follows from the fair-spinner model.

## Connect mathematics to AI

Statistics summarises observations and probability describes uncertainty. Linear algebra represents and transforms arrays, such as the pixel values of an image. Calculus studies rates of change and can help adjust model parameters during training.

A model can represent each image as a numerical array. Statistics can summarise errors on a test set; probability can describe uncertainty. Calculus helps study how changing parameters affects a training objective. Compare the model on examples that were not used for training and check whether the test data represent the intended setting.

## Compare events

On a fair die, rolling 7 is impossible and rolling a number from 1 to 6 is certain. Rolling an odd number and rolling an even number are equally likely. Rolling below 5 is more likely than rolling above 5.

## Recognise relationships

In 5, 8, 11, 14, a rule of adding 3 gives 17. Explain that assumption. In a picture analogy, if one circle becomes a square, the same shape substitution may transform a triangle into a different shape only if the mapping is specified. A single pair may not establish a unique rule.

## Practice with answers

**What is the probability of B on the fair spinner?**

Five of eight sectors are marked B, so P(B) = 5/8. The two probabilities sum to 1.

**Why might a model trained on library records fail during holidays?**

Borrowing patterns can change during holidays. Evaluate on representative holiday records before applying the model to that setting.

## Source references

- [CBSE Artificial Intelligence Class IX curriculum, Unit 3](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
- Class IX AI facilitator handbook, Unit 3.1. Examples and exercises above are original GRID study aids.
