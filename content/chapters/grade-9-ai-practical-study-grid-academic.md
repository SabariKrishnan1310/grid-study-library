---
id: "grade-9-ai-practical-study-grid-academic"
title: "Python Practical · Examination Workbook"
grade: 9
board: "CBSE"
subject: "Artificial Intelligence"
chapter: 0
kind: "Notes"
---
> This six-program workbook is practice. The CBSE 2026–27 practical file requires at least 15 programs.

## Practical examination workbook

Write each program yourself before checking the model. The input examples assume valid integer text. Test the supplied boundary cases as well as a typical value.

### 1. Convert and total two marks

Model solution

~~~python
a = int(input())
b = int(input())
print(a + b)
~~~

Sample input

~~~text
12
8
~~~

Expected output

~~~text
20
~~~

The two input strings are converted to integers before addition. Without conversion, 12 and 8 would join as 128. With conversion, their sum is 20.

**Check** · Why does adding two input() results differ from adding two integers?

### 2. Classify a mark

Model solution

~~~python
mark = int(input())
if mark < 0 or mark > 100:
    print('Invalid')
elif mark >= 50:
    print('Pass')
else:
    print('Review')
~~~

Sample input

~~~text
50
~~~

Expected output

~~~text
Pass
~~~

At 0 the else branch runs, at 50 the pass branch runs, and the range check rejects 101.

**Check** · Which branch runs at 0, 50 and 101?

### 3. Sum a fixed range

Model solution

~~~python
total = 0
for n in range(1, 6):
    total += n
print(total)
~~~

Sample input

~~~text
(none)
~~~

Expected output

~~~text
15
~~~

The values are 1, 2, 3, 4 and 5. The running totals are 1, 3, 6, 10 and 15. The stop value 6 is excluded.

**Check** · How would the result change if range(1, 5) were used?

### 4. Count down to zero

Model solution

~~~python
n = int(input())
while n > 0:
    print(n)
    n -= 1
~~~

Sample input

~~~text
3
~~~

Expected output

~~~text
3
2
1
~~~

For 3, each iteration prints the current value and reduces it by one. For 0, the condition is false immediately.

**Check** · What happens if the update is removed when n starts positive?

### 5. Average a nonempty list

Model solution

~~~python
marks = [12, 18, 15]
total = 0
for mark in marks:
    total += mark
if len(marks) > 0:
    print(total / len(marks))
else:
    print('No marks')
~~~

Sample input

~~~text
(none)
~~~

Expected output

~~~text
15.0
~~~

The loop adds 12, 18 and 15 to give 45. There are three items, so true division gives 15.0. An empty list needs the other branch.

**Check** · Why must the program check the list length before division?

### 6. Test parity using a remainder

Model solution

~~~python
n = int(input())
if n % 2 == 0:
    print('Even')
else:
    print('Odd')
~~~

Sample input

~~~text
8
~~~

Expected output

~~~text
Even
~~~

A remainder of zero on division by 2 identifies an even integer. For 7 the remainder is 1, so it is odd. For 0 the remainder is 0, so it is even.

**Check** · Predict the output for 7 and 0.

## Source and scope

School Python Content Manual, Entrar assignment 46, pages 3–72 and 75–85. Programs and inputs are original practice examples. Python language reference: [More control flow](https://docs.python.org/3/tutorial/controlflow.html), [data structures](https://docs.python.org/3/tutorial/datastructures.html), and [built-in functions](https://docs.python.org/3/library/functions.html).
