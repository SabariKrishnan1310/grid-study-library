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

![Introduction to Python study model](__GRID_BASE__/media/grid-ai-python.svg)

### Algorithms and flowcharts

An algorithm is a finite, ordered set of steps for solving a problem. Specify inputs, outputs and decisions before coding. A flowchart represents the steps with symbols such as an oval for start or end, a parallelogram for input or output, a rectangle for processing and a diamond for a decision. Arrows show the direction of control.

**Trace a decision** · To decide whether a number is even, read n, calculate n % 2, then test whether the remainder is zero. Follow the Yes branch to print Even and the No branch to print Odd. Both branches end.

### Names and statements

Python executes statements in order unless control flow changes the order. A comment starts with # outside a string. Names are case-sensitive and may contain letters, digits and underscores, but cannot start with a digit or be a keyword. Indentation groups statements into blocks.

**Find the error** · The names total_marks and Total_marks refer to different names. 2marks is invalid. An if header needs a colon and its body must be indented.

### Values and conversion

A variable name refers to a value. Common types are int, float, str and bool. input() returns a string. Convert with int() or float() when arithmetic is needed. int("12") succeeds, while int("twelve") raises ValueError. print() displays a value.

**Trace input** · If the user enters 12 and 3, int(input()) twice gives integers 12 and 3. Their sum is 15. Without conversion, adding the strings gives "123".

### Operators and expressions

Use +, -, *, /, //, % and ** for arithmetic. / performs true division, // floors the quotient, % gives the remainder and ** raises to a power. Comparisons include ==, !=, <, <=, > and >=. Combine conditions with and, or and not. Assignment = binds a name; == tests equality.

**Evaluate in order** · For 7 + 3 * 2 the result is 13. Parentheses change (7 + 3) * 2 to 20. For 17 // 5 the result is 3 and 17 % 5 is 2. Use ASCII hyphen for subtraction in code.

### Lists and indexing

A list is ordered and mutable. Index 0 selects the first item; index -1 selects the last. A slice a[start:stop] includes start and excludes stop. An out-of-range index raises IndexError, while a slice can safely stop beyond the end.

**Trace a slice** · For a = [4, 8, 12, 16, 20], a[1:4] is [8, 12, 16]. a[-2:] is [16, 20]. a[0] = 9 changes the first item.

### List operations

append(x) adds one item, insert(i, x) adds at a position and extend(items) adds each item from an iterable. remove(x) deletes the first matching value and raises ValueError if absent. pop(i) removes and returns the item at index i. sort() sorts the list in place and returns None. len(a) gives the number of items.

**Choose a method** · If a = [2, 4], a.append([6, 8]) produces [2, 4, [6, 8]]. Starting again with [2, 4], a.extend([6, 8]) produces [2, 4, 6, 8].

### Conditions

An if statement tests a condition. elif tests another condition if earlier ones were false, and else handles the remaining case. Only the first matching branch executes. Nested conditions test a further decision inside a branch.

**Boundary checks** · For if mark >= 80 followed by elif mark >= 40, 80 enters the first branch and 40 enters the second. Test values just below, at and above each boundary.

### Loops

A for loop visits items in an iterable. range(1, 5) gives 1, 2, 3, 4. A while loop repeats while its condition is true. Update the counter or other state so the condition can become false. An accumulator stores a running result.

**Trace a loop** · Starting total = 0, for n in range(1, 4) with total += n gives totals 1, 3, 6. The final total is 6. The stop value 4 is excluded.

### Running and checking programs

Python can run in an editor, terminal or notebook. A notebook cell runs in a kernel and may retain values from earlier executions. Restart and run cells in order to check that a result does not depend on stale state. Read the final line of a traceback for the exception type and message.

**Debug systematically** · Check syntax and indentation first, then test a normal input and a boundary input. A ValueError from int() means the supplied text cannot be parsed as an integer. Use a small trace to locate the first unexpected value.

## Practical checks

Trace a program using normal input and a boundary value. Check the output against the Academic Edition program collection.


## Source references

- Entrar Grade IX Python Content Manual, assignment 046
- [CBSE 417 Class IX curriculum 2026–27, Unit 5](https://cbseacademic.nic.in/web_material/Curriculum27/Sec/417-AI-IX.pdf)
- [Python tutorial — introduction](https://docs.python.org/3/tutorial/introduction.html)
- [Python tutorial — control flow](https://docs.python.org/3/tutorial/controlflow.html)
- [Python tutorial — data structures](https://docs.python.org/3/tutorial/datastructures.html)
