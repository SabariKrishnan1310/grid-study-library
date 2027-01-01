#!/usr/bin/env python3
"""Refresh the two Grade 9 AI mathematics families and their reviewed edition sources."""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[2]
TITLE = "Mathematics for AI: Statistics and Probability"
MODEL = "![Study model linking summarising data, measuring uncertainty and interpreting a prediction](__GRID_BASE__/media/grid-ai-math.svg)"
SOURCE = """## Source references

- [CBSE Artificial Intelligence Class IX curriculum, Unit 3](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
- Class IX AI facilitator handbook, Unit 3.1. Examples and exercises above are original GRID study aids.
"""
ACADEMIC = r"""## Start with a pattern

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
"""
REVISION = r"""## Patterns and AI

State the rule and test it against the examples. In 3, 7, 11, 15, adding 4 gives 19. A finite sequence may fit several rules. For picture analogies, check shape, count, position and rotation.

| Mathematics | Use |
| --- | --- |
| Statistics | Summarise data |
| Probability | Describe uncertainty |
| Linear algebra | Represent and transform arrays |
| Calculus | Study change during training |

## Data and summaries

Record the variable, units and source. A biased sample can mislead. Mean = sum/count. Median = middle of sorted data, or the average of the middle two. Mode = most frequent value; there need not be one unique mode. Range = maximum − minimum.

For 5, 10, 10, 15, 20, mean = 12, median = 10, mode = 10 and range = 15. Replacing 20 with 70 raises the mean to 22, while the median stays 10.

## Events and probability

For equally likely outcomes, P(E) = favourable outcomes / total outcomes. Impossible = 0, certain = 1. P(not E) = 1 − P(E). A bag with one red, two blue and one green marble gives P(blue) = 2/4 = 1/2. Count individual marbles, not colours.

A fair coin has theoretical P(heads) = 1/2. Observing 18 heads in 30 tosses gives experimental frequency 0.6. A forecast expresses uncertainty, and a model can fail on unfamiliar data.

## Test yourself

**Find the median of 2, 4, 8, 10.** The middle values are 4 and 8, so the median is 6.
"""
RECALL = r"""## Recall checklist

- **Pattern** — State and test the rule. Check number, shape, position and rotation.
- **Statistics** — Summarise observations. Check the sample and units.
- **Probability** — Describe uncertainty from a defined experiment.
- **Linear algebra** — Represent and transform arrays of numbers.
- **Calculus** — Study change, including during model training.
- **Mean** — Sum divided by count.
- **Median** — Sort first. Average the middle two when the count is even.
- **Mode** — Most frequent value. There may be no unique mode.
- **Range** — Maximum minus minimum.
- **Complement** — P(not E) = 1 − P(E).
- **Equally likely** — Count outcomes only when each has the same chance.
- **Experiment** — Observed frequency can differ from theoretical probability.

## Retrieval check

A bag has one red, two blue and one green marble. What is P(blue)?

**Answer** — 2/4 = 1/2 when each marble is equally likely.
"""
STUDY = r"""## Read data before making a prediction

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
"""
STUDY_REV = """## Revision guide

- **Observation** — Identify what each value measures and record its units.
- **Mean** — Add values and divide by count. For 2, 4, 4, 6, 9, the mean is 5.
- **Median** — Sort first. The median is 4 in the five-value example.
- **Mode and range** — The mode is 4 and the range is 7.
- **Probability** — On a fair eight-sector spinner with three A sectors, P(A) = 3/8 and P(not A) = 5/8.
- **AI** — Use representative data and separate testing. A prediction can be wrong.
- **Patterns** — Adding 3 to 5, 8, 11, 14 gives 17 under that rule.
- **Tools** — Statistics summarises data, probability describes uncertainty, linear algebra transforms arrays and calculus studies change.
- **Events** — On a fair die, 7 is impossible, 1–6 is certain, and odd and even are equally likely.

## Test yourself

If 9 changes to 19 in the five-value example, the mean rises to 7 while the median stays 4.
"""
STUDY_RECALL = """## Recall checklist

- **Data** — Identify the observation, variable and units.
- **Mean** — Sum divided by count.
- **Median** — Sort first. Average the middle two when the count is even.
- **Range** — Largest minus smallest.
- **Probability** — Count equally likely outcomes.
- **Complement** — Subtract the event probability from 1.
- **AI evaluation** — Test on representative unseen examples.
- **Patterns** — State the rule and check each step.

## Retrieval check

What is P(B) if five of eight equally likely sectors are marked B?

**Answer** — 5/8.
"""
primary = ["## Visual model\n\n" + MODEL + "\n\n" + b for b in (ACADEMIC, REVISION, RECALL)]
folder = ROOT / "content/editions/grade-9-ai-math-reviewed"
manifest = json.loads((folder / "manifest.json").read_text())
manifest["sources"] = [
    {"reference": "CBSE Artificial Intelligence Class IX curriculum, Unit 3", "url": "https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf", "scope": "Prescribed learning outcomes"},
    {"reference": "Class IX AI facilitator handbook, Unit 3.1", "scope": "Teaching scope and examples"},
    {"reference": "GRID original worked examples and diagram", "scope": "Original teaching material"},
]
(folder / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
refs = """## Source references

- [CBSE Artificial Intelligence Class IX curriculum, Unit 3](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
- Class IX AI facilitator handbook, Unit 3.1
- GRID original worked examples and diagram
"""
for tier, body, study in zip(("academic", "revision", "recall"), primary, (STUDY, STUDY_REV, STUDY_RECALL)):
    (folder / (tier + ".md")).write_text(body.rstrip() + "\n")
    chapter = ROOT / "content/chapters" / ("grade-9-ai-math-reviewed-grid-" + tier + ".md")
    header = chapter.read_text().split("---", 2)[1]
    chapter.write_text("---" + header + "---\n" + body.rstrip() + "\n\n" + refs)
    chapter = ROOT / "content/chapters" / ("grade-9-math-ai-study-grid-" + tier + ".md")
    header = chapter.read_text().split("---", 2)[1]
    chapter.write_text("---" + header + "---\n## Study model\n\n![Math for AI model showing the sample mean and the probability of a spinner outcome](__GRID_BASE__/media/grid-ai-math-study.svg)\n\n" + study.rstrip() + "\n\n" + SOURCE)
