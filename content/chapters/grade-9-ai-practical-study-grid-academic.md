---
id: "grade-9-ai-practical-study-grid-academic"
title: "Python Practical · Examination Workbook"
grade: 9
board: "CBSE"
subject: "Artificial Intelligence"
chapter: 0
kind: "Notes"
---

## GRID Academic Edition

<figure><img src="__GRID_BASE__/media/grade-9-ai-practical-study.svg" alt="Python Practical · Examination Workbook concept map showing related study topics" /><figcaption>Concept map · Python Practical · Examination Workbook</figcaption></figure>

## Input and output

Use input() to read text and print() to display a result. Convert with int() or float() when doing numeric arithmetic. Test with a normal and a boundary value.

## Operators

Use +, -, *, /, //, %, ** for arithmetic. Parentheses control grouping. Comparisons produce Boolean values.

## Decisions

An if block runs when its condition is true. elif tests another condition, and else handles the remaining case. Indent each block consistently.

## Loops

A for loop iterates over a sequence or range. A while loop repeats while its condition holds. Trace the changing variable and check termination.

## Lists

A list stores ordered items. Index 0 is the first item. append() adds an item and len() counts items. Traverse with for item in items.

## Worked application

**Write a program to sum a list of three integers.**

Read each with int(input()), store in a list and add each value in a for loop. Compare with sum(items) if permitted by the question.

## Check your understanding

- Explain input and output in your own words. Use the section above to check your explanation.
- Explain operators in your own words. Use the section above to check your explanation.
- Explain decisions in your own words. Use the section above to check your explanation.
- Explain loops in your own words. Use the section above to check your explanation.
- Explain lists in your own words. Use the section above to check your explanation.

## Source and scope

Grade 9 Python Content Manual (Entrar assignment 46); supplied annual practical portion. Explanations and examples are original study aids. Check class worksheets for additional prescribed details.


## Practical workshop

### Read and convert input

```python
name = input("Name: ")
age = int(input("Age: "))
print(name, "will be", age + 1, "next year")
```

With inputs Asha and 14, the last line is `Asha will be 15 next year`. The age conversion is needed because input returns text. An invalid integer raises ValueError.

### Choose a branch

```python
mark = int(input("Mark: "))
if mark < 0 or mark > 100:
    print("Invalid mark")
elif mark >= 80:
    print("Distinction")
elif mark >= 40:
    print("Pass")
else:
    print("Try again")
```

Trace 39, 40, 80 and 101. Conditions are checked in order and only the first matching branch runs. The thresholds are practice examples.

### Count with a loop

```python
total = 0
for n in range(1, 6):
    total = total + n
print(total)
```

The output is 15. The stop value 6 is excluded. The accumulator changes from 0 to 1, 3, 6, 10 and 15.

### Repeat while a condition holds

```python
count = 3
while count > 0:
    print(count)
    count = count - 1
```

This prints 3, 2 and 1 on separate lines. Without the update, the condition remains true and the loop does not terminate.

### Process a list

```python
scores = [12, 18, 15]
total = 0
for score in scores:
    total += score
print(total / len(scores))
```

The output is 15.0. The list contains three values. Check that a list is nonempty before dividing by its length.

## Debugging checklist

Read the error line and check indentation, brackets, data types and loop updates. Use a normal input, a boundary input and an invalid input where the program accepts user input. These examples assume valid integer text where conversion is used.

## Practice without running

Predict `7 // 2`, `7 % 2` and `len([2, 4, 6])`. Explain why `range(3)` visits 0, 1 and 2.

**Check** 3, 1 and 3. The stop bound is excluded.

![Control flow for the practice mark classifier](__GRID_BASE__/media/grid-guide-python-flow.svg)
