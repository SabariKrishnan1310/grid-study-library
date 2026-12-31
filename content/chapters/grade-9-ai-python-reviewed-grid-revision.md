---
id: "grade-9-ai-python-reviewed-grid-revision"
title: "Introduction to Python"
subject: "Artificial Intelligence"
grade: 9
board: "CBSE"
chapter: 0
kind: "Revision"
---
## Revision guide

- **Programs and syntax** — An algorithm is a sequence of steps for a task. A program expresses steps in a programming language. Python uses indentation to group statements. Comments begin with #. Identifiers cannot begin with a digit or use a keyword.

- **Values and input** — Common types include int, float, str and bool. Assignment binds a name to a value. input() returns a string, so use int() or float() when numeric conversion is appropriate. print() displays output.

- **Operators** — Arithmetic includes +, −, *, /, //, % and **. In Python the subtraction operator is the ASCII hyphen. Comparisons produce Boolean values. and, or and not combine conditions. = assigns while == tests equality.

- **Lists and tuples** — A list is an ordered mutable collection. Indexing begins at 0 and negative indices count from the end. append adds one item, extend adds items from an iterable and pop removes an item by index. Slices exclude their stop index. Tuples are ordered and immutable.

- **Control flow** — if, elif and else select a branch. A for loop iterates over items or a range. A while loop repeats while a condition is true. Update the condition when needed to avoid an infinite loop. The school excludes manual pages 73–74.

- **Worked trace** — For values = [3, 6, 9], total = 0 followed by a loop adding each value gives totals 3, 9 and 18. A condition total > 10 becomes true at the last step. Use a trace table to track changing values.

- **Practice code** — Read this original example and predict the output before running it. The output is 2 followed by 4.

```python
for number in range(1, 5):
    if number % 2 == 0:
        print(number)
```

![Introduction to Python teaching diagram: Input and data types, Conditions and collections, Loops and output](__GRID_BASE__/media/grid-ai-python.svg)

## Check your understanding

**What is the difference between = and ==?**

The first assigns a value to a name. The second compares two values for equality.


## Source references

- Entrar AI assignment 046
- GRID original worked examples and diagrams
