---
id: "grade-9-ai-project-reviewed-grid-academic"
title: "AI Reflection, Project Cycle and Ethics"
subject: "Artificial Intelligence"
grade: 9
board: "CBSE"
chapter: 0
kind: "Notes"
---
## Visual model

![AI Reflection, Project Cycle and Ethics teaching diagram: Problem scoping, Data and modelling, Evaluation and deployment](__GRID_BASE__/media/grid-ai-project.svg)

## AI reflection

AI systems perform tasks such as recognising images, processing language or finding patterns in data. Computer vision works with images, natural language processing works with language, and data-based systems can find patterns in records. A system can be useful without being infallible. Ask who benefits, who may be excluded and who remains responsible.

## Problem scoping

The 4Ws are Who, What, Where and Why. Identify affected stakeholders, the problem, its setting and the reason it matters. State a specific goal before choosing a tool. For a leaking-tap detector, students and maintenance staff are stakeholders, school washrooms are the setting, and earlier identification of leaks is the goal.

## Data acquisition

Identify the features needed to answer the question, such as the time and observed flow rate of a tap. Choose reliable sources, obtain permission and collect observations from different locations and times. A sample from one washroom may not represent the whole school. Avoid collecting identifying information when it is unnecessary.

## Data exploration

Inspect the acquired data for missing records, duplicates, inconsistent units and unusual values. Clean errors with a documented reason, then use tables or graphs to examine patterns. A relationship between two features does not by itself prove that one causes the other.

## Modelling

A rule-based model follows rules specified by people, such as flagging a flow rate above a chosen threshold. A learning-based model learns patterns from examples. Choose an approach suited to the problem and available data. Keep test examples separate from training so evaluation can measure performance on unseen cases.

## Evaluation

Compare predictions with known outcomes. For a leak detector, a true positive is a leak correctly flagged, a false positive is a sound tap flagged, a false negative is a leak missed, and a true negative is a sound tap correctly ignored. If 8 leaks and 12 sound taps are tested, with 6 leaks flagged and 3 sound taps flagged, TP = 6, FN = 2, FP = 3 and TN = 9. Accuracy is (6 + 9)/20 = 75%. A missed leak and an unnecessary inspection have different consequences.

## Deployment and iteration

Deployment makes a tested solution available for use. Monitor errors and feedback in the actual setting, retain human oversight and revisit earlier stages when conditions change. A school could pilot the detector with maintenance staff before widening its use.

## Ethics and access

Morality concerns beliefs about right and wrong, while ethics examines principles for deciding what ought to be done. AI ethics considers fairness, privacy, transparency and accountability. A learning tool that works only on expensive devices can exclude students. Check who is missing from the data, minimise personal information, explain decisions and provide a way to challenge errors. Ethical questions arise throughout the cycle.

## Worked example

A school proposes a leak detector. Scope the problem with the 4Ws, collect flow observations with permission, and check measurements for errors. Compare a threshold rule with a learned model on held-out observations. Ask staff to inspect flagged taps, review missed leaks and revise the system when feedback shows a weakness.

## Check and explain

### Why keep test data separate from training data?

A separate test set helps estimate performance on unseen examples. Testing on training examples can make a model appear more reliable than it is.


## Source references

- Entrar AI assignment 260
- GRID original worked examples and diagrams
- [CBSE Class IX Artificial Intelligence 2026–27 curriculum, pp. 4–6](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
