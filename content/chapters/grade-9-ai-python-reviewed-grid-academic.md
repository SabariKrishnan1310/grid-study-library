---
id: "grade-9-ai-python-reviewed-grid-academic"
title: "Introduction to Python"
subject: "Artificial Intelligence"
grade: 9
board: "CBSE"
chapter: 0
kind: "Notes"
---
## Visual model

![Introduction to Python study model](__GRID_BASE__/media/grid-ai-python.svg)

## Study scope

The school portion covers manual pages 3–72 and 75–85. Pages 73–74 and the later packages chapter are outside this portion. The practical examples below are original exercises aligned with the listed topics.

## Decision flowchart

![Even or odd decision flowchart](__GRID_BASE__/media/grid-ai-python-flowchart.svg)

## Algorithms and flowcharts

An algorithm is a finite, ordered set of steps for solving a problem. Specify inputs, outputs and decisions before coding. A flowchart represents the steps with symbols such as an oval for start or end, a parallelogram for input or output, a rectangle for processing and a diamond for a decision. Arrows show the direction of control.

### Trace a decision

To decide whether a number is even, read n, calculate n % 2, then test whether the remainder is zero. Follow the Yes branch to print Even and the No branch to print Odd. Both branches end.

## Names and statements

Python executes statements in order unless control flow changes the order. A comment starts with # outside a string. Names are case-sensitive and may contain letters, digits and underscores, but cannot start with a digit or be a keyword. Indentation groups statements into blocks.

### Find the error

The names total_marks and Total_marks refer to different names. 2marks is invalid. An if header needs a colon and its body must be indented.

## Values and conversion

A variable name refers to a value. Common types are int, float, str and bool. input() returns a string. Convert with int() or float() when arithmetic is needed. int("12") succeeds, while int("twelve") raises ValueError. print() displays a value.

### Trace input

If the user enters 12 and 3, int(input()) twice gives integers 12 and 3. Their sum is 15. Without conversion, adding the strings gives "123".

## Operators and expressions

Use +, -, *, /, //, % and ** for arithmetic. / performs true division, // floors the quotient, % gives the remainder and ** raises to a power. Comparisons include ==, !=, <, <=, > and >=. Combine conditions with and, or and not. Assignment = binds a name; == tests equality.

### Evaluate in order

For 7 + 3 * 2 the result is 13. Parentheses change (7 + 3) * 2 to 20. For 17 // 5 the result is 3 and 17 % 5 is 2. Use ASCII hyphen for subtraction in code.

## Lists and indexing

A list is ordered and mutable. Index 0 selects the first item; index -1 selects the last. A slice a[start:stop] includes start and excludes stop. An out-of-range index raises IndexError, while a slice can safely stop beyond the end.

### Trace a slice

For a = [4, 8, 12, 16, 20], a[1:4] is [8, 12, 16]. a[-2:] is [16, 20]. a[0] = 9 changes the first item.

## List operations

append(x) adds one item, insert(i, x) adds at a position and extend(items) adds each item from an iterable. remove(x) deletes the first matching value and raises ValueError if absent. pop(i) removes and returns the item at index i. sort() sorts the list in place and returns None. len(a) gives the number of items.

### Choose a method

If a = [2, 4], a.append([6, 8]) produces [2, 4, [6, 8]]. Starting again with [2, 4], a.extend([6, 8]) produces [2, 4, 6, 8].

## Conditions

An if statement tests a condition. elif tests another condition if earlier ones were false, and else handles the remaining case. Only the first matching branch executes. Nested conditions test a further decision inside a branch.

### Boundary checks

For if mark >= 80 followed by elif mark >= 40, 80 enters the first branch and 40 enters the second. Test values just below, at and above each boundary.

## Loops

A for loop visits items in an iterable. range(1, 5) gives 1, 2, 3, 4. A while loop repeats while its condition is true. Update the counter or other state so the condition can become false. An accumulator stores a running result.

### Trace a loop

Starting total = 0, for n in range(1, 4) with total += n gives totals 1, 3, 6. The final total is 6. The stop value 4 is excluded.

## Running and checking programs

Python can run in an editor, terminal or notebook. A notebook cell runs in a kernel and may retain values from earlier executions. Restart and run cells in order to check that a result does not depend on stale state. Read the final line of a traceback for the exception type and message.

### Debug systematically

Check syntax and indentation first, then test a normal input and a boundary input. A ValueError from int() means the supplied text cannot be parsed as an integer. Use a small trace to locate the first unexpected value.

## Practical program collection

### 1. Print a label

~~~python
print("Grade 9")
~~~

Expected output for the sample input

~~~text
Grade 9
~~~

### 2. Sum two numbers

~~~python
a = 15
b = 20
print(a + b)
~~~

Expected output for the sample input

~~~text
35
~~~

### 3. Convert kilometres to metres

~~~python
km = float(input())
print(km * 1000)
~~~

Expected output for the sample input

~~~text
2500.0
~~~

Enter these values in order

~~~text
2.5
~~~

### 4. Square a number

~~~python
n = int(input())
print(n ** 2)
~~~

Expected output for the sample input

~~~text
49
~~~

Enter these values in order

~~~text
7
~~~

### 5. Calculate simple interest

~~~python
p = float(input())
r = float(input())
t = float(input())
print(p * r * t / 100)
~~~

Expected output for the sample input

~~~text
900.0
~~~

Enter these values in order

~~~text
2000
4.5
10
~~~

### 6. Rectangle measures

~~~python
length = float(input())
width = float(input())
print(length * width)
print(2 * (length + width))
~~~

Expected output for the sample input

~~~text
24.0
22.0
~~~

Enter these values in order

~~~text
8
3
~~~

### 7. Average three marks

~~~python
a = float(input())
b = float(input())
c = float(input())
print((a + b + c) / 3)
~~~

Expected output for the sample input

~~~text
75.0
~~~

Enter these values in order

~~~text
75
85
65
~~~

### 8. Discount amount

~~~python
price = float(input())
percent = float(input())
print(price * (1 - percent / 100))
~~~

Expected output for the sample input

~~~text
180.0
~~~

Enter these values in order

~~~text
200
10
~~~

### 9. Cuboid volume

~~~python
l = float(input())
w = float(input())
h = float(input())
print(l * w * h)
print(2 * (l*w + w*h + h*l))
~~~

Expected output for the sample input

~~~text
24.0
52.0
~~~

Enter these values in order

~~~text
2
3
4
~~~

### 10. Even or odd

~~~python
n = int(input())
if n % 2 == 0:
    print("Even")
else:
    print("Odd")
~~~

Expected output for the sample input

~~~text
Odd
~~~

Enter these values in order

~~~text
7
~~~

### 11. Classify a number

~~~python
n = int(input())
if n > 0:
    print("Positive")
elif n < 0:
    print("Negative")
else:
    print("Zero")
~~~

Expected output for the sample input

~~~text
Zero
~~~

Enter these values in order

~~~text
0
~~~

### 12. Multiplication table

~~~python
n = int(input())
for i in range(1, 6):
    print(n * i)
~~~

Expected output for the sample input

~~~text
5
10
15
20
25
~~~

Enter these values in order

~~~text
5
~~~

### 13. Sum with while

~~~python
n = int(input())
total = 0
i = 1
while i <= n:
    total += i
    i += 1
print(total)
~~~

Expected output for the sample input

~~~text
10
~~~

Enter these values in order

~~~text
4
~~~

### 14. Modify a list

~~~python
names = ["A", "B", "C"]
names.remove("B")
names.append("D")
print(names)
~~~

Expected output for the sample input

~~~text
['A', 'C', 'D']
~~~

### 15. Extend and sort

~~~python
values = [10, 20, 30, 40]
values.extend([14, 15, 12])
values.sort()
print(values)
~~~

Expected output for the sample input

~~~text
[10, 12, 14, 15, 20, 30, 40]
~~~

### 16. Slice and total

~~~python
values = [23, 12, 5, 9, 65, 44]
print(values[1:4])
print(values[-4:-1])
print(sum(values))
~~~

Expected output for the sample input

~~~text
[12, 5, 9]
[5, 9, 65]
158
~~~

## Check and explain

### What is the difference between = and ==?

The first assigns a value to a name. The second compares two values for equality.


## Source references

- Entrar Grade IX Python Content Manual, assignment 046
- [CBSE 417 Class IX curriculum 2026–27, Unit 5](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
- [Python tutorial — introduction](https://docs.python.org/3/tutorial/introduction.html)
- [Python tutorial — control flow](https://docs.python.org/3/tutorial/controlflow.html)
- [Python tutorial — data structures](https://docs.python.org/3/tutorial/datastructures.html)
