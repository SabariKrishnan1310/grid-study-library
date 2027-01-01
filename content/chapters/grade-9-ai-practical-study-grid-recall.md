---
id: "grade-9-ai-practical-study-grid-recall"
title: "Python Practical · Examination Workbook"
grade: 9
board: "CBSE"
subject: "Artificial Intelligence"
chapter: 0
kind: "Revision"
---
## Practical recall checklist

- **Convert and total two marks** · What does int(input()) change? Compare adding the strings '12' and '8' with adding the integers.

- **Classify a mark** · A mark is invalid outside 0–100, a pass at 50 or above, and otherwise needs review. Classify 0, 50 and 101.

- **Sum a fixed range** · What values does range(1, 6) produce, and what is their sum?

- **Count down to zero** · A while loop prints n and subtracts 1 while n > 0. Trace n = 3 and n = 0.

- **Average a nonempty list** · Find the mean of [12, 18, 15] using a loop. What should happen for an empty list?

- **Test parity using a remainder** · What does n % 2 == 0 test? Predict the result for 7 and 0.

## Check your recall

- The two input strings are converted to integers before addition. Without conversion, 12 and 8 would join as 128. With conversion, their sum is 20.
- At 0 the else branch runs, at 50 the pass branch runs, and the range check rejects 101.
- The values are 1, 2, 3, 4 and 5. The running totals are 1, 3, 6, 10 and 15. The stop value 6 is excluded.
- For 3, each iteration prints the current value and reduces it by one. For 0, the condition is false immediately.
- The loop adds 12, 18 and 15 to give 45. There are three items, so true division gives 15.0. An empty list needs the other branch.
- A remainder of zero on division by 2 identifies an even integer. For 7 the remainder is 1, so it is odd. For 0 the remainder is 0, so it is even.

## Source and scope

School Python Content Manual, Entrar assignment 46, pages 3–72 and 75–85. Programs and inputs are original practice examples. Python language reference: [More control flow](https://docs.python.org/3/tutorial/controlflow.html), [data structures](https://docs.python.org/3/tutorial/datastructures.html), and [built-in functions](https://docs.python.org/3/library/functions.html).
