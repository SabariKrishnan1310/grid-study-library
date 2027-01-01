---
id: "grade-9-ai-math-reviewed-grid-academic"
title: "Mathematics for AI: Statistics and Probability"
subject: "Artificial Intelligence"
grade: 9
board: "CBSE"
chapter: 0
kind: "Notes"
---
## Visual model

![Study model linking summarising data, measuring uncertainty and interpreting a prediction](__GRID_BASE__/media/grid-ai-math.svg)

## Start with a pattern

A pattern is a relationship that repeats or follows a rule. In 3, 7, 11, 15, the difference between consecutive values is 4. Continuing that rule gives 19. A short sequence can fit more than one rule, so explain the rule you used. In a picture analogy, a triangle changing to two triangles suggests that a circle could change to two circles. Check whether the rule concerns number, shape, position or rotation.

AI systems can learn patterns from numbers, images or language. A pattern in training data may not hold for new data. For example, a model trained on photographs in bright light may struggle with dark photographs.

## Four mathematical tools

| Tool | What it helps us do | Example in AI |
| --- | --- | --- |
| Statistics | Summarise and interpret observations | Compare errors across groups |
| Probability | Describe uncertainty | Estimate the chance of an outcome |
| Linear algebra | Represent and transform collections of numbers | Represent image pixels as arrays |
| Calculus | Study rates of change | Adjust model parameters during training |

For a simple linear-equation example, suppose six items cost ₹44. Each pencil costs ₹10 and each eraser ₹2. Let p and e be their counts. Then p + e = 6 and 10p + 2e = 44. Substitute e = 6 − p to get 10p + 12 − 2p = 44, so p = 4 and e = 2. Check that 4 + 2 = 6 and 4 × 10 + 2 × 2 = 44. Solving equations is one use of linear algebra.

These are broad uses. A model's numerical confidence is not a guarantee that its answer is correct.

## Collect and organise data

Define the question before collecting data. Record the variable, its units, the source and how observations were selected. A count is discrete, while a measured quantity such as time can take values over an interval. Categories such as transport type describe groups.

For a class travel survey, record one answer per learner. A frequency table shows how often each answer occurs. If only bus users are asked, the table cannot describe the whole class. Avoid recording names when anonymous counts answer the question.

| Travel time in minutes | 5 | 10 | 15 | 20 | 25 |
| --- | --- | --- | --- | --- | --- |
| Number of learners | 1 | 2 | 1 | 1 | 0 |

The table contains five learners. The most common time is 10 minutes. Expand the frequency counts to 5, 10, 10, 15, 20 before calculating the mean or median.

## Centre and spread

The mean is the sum of the values divided by their count. The median is the middle value after sorting. For an even count, average the two middle values. The mode is the most frequent value. There may be multiple modes, or no single most frequent value. The range is the maximum minus the minimum.

For 5, 10, 10, 15, 20, the sum is 60 and the mean is 60/5 = 12 minutes. The median is 10, the mode is 10 and the range is 20 − 5 = 15 minutes. For 2, 4, 8, 10, the median is (4 + 8)/2 = 6.

A very large or small value can change the mean considerably. Replacing 20 with 70 in the first dataset raises the mean to 110/5 = 22, while the median remains 10. Check whether an unusual value is a genuine observation before deciding how to report it. Two datasets can have the same mean and different ranges.

## Probability and events

An experiment has possible outcomes. An event is a set of outcomes of interest. For equally likely outcomes, P(E) = number of outcomes in E / total number of outcomes. Probabilities lie between 0 and 1. An impossible event has probability 0 and a certain event has probability 1. Equally likely events have the same probability. For example, on a fair die, rolling below 5 is more likely than rolling above 5 because 4/6 exceeds 1/6. The comparison depends on the experiment.

A bag contains one red, two blue and one green marble. If each marble is equally likely to be drawn, P(blue) = 2/4 = 1/2. P(not blue) = 1 − 1/2 = 1/2. The four individual marbles are equally likely; the three colours are not.

## Experimental and theoretical probability

A fair coin has theoretical P(heads) = 1/2. If a class observes 18 heads in 30 tosses, the experimental relative frequency is 18/30 = 0.6. Results can differ from the theoretical value in a small sample. Repeated trials under comparable conditions can give a more stable estimate. A result from past trials alone does not establish the probability of the next toss.

## Apply the ideas

Weather forecasters use observations and models to estimate the chance of rain. A probability of 70% does not mean rain for 70% of the day. In sport, a batting average summarises past performance under a particular definition; it does not guarantee the next score. Public health teams can compare case counts across places, while checking population size, reporting and uncertainty.

## Check and explain

**Why can a model perform poorly on new examples?**

The new examples may differ from the training data. Compare performance on separate, representative examples and inspect errors before trusting the model.

**A fair die is rolled once. What is P(even)?**

The even outcomes are 2, 4 and 6. There are six equally likely outcomes, so P(even) = 3/6 = 1/2.

## Source references

- [CBSE Artificial Intelligence Class IX curriculum, Unit 3](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
- Class IX AI facilitator handbook, Unit 3.1
- GRID original worked examples and diagram
