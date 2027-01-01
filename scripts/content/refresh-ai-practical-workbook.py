#!/usr/bin/env python3
"""Publish original, executable Python practice aligned with the school manual."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
BASE = "grade-9-ai-practical-study-grid-"
PROGRAMS = [
    {
        "title": "Convert and total two marks",
        "code": "a = int(input())\nb = int(input())\nprint(a + b)",
        "cases": [("12\n8\n", "20\n"), ("0\n0\n", "0\n")],
        "trace": "The two input strings are converted to integers before addition. Without conversion, 12 and 8 would join as 128. With conversion, their sum is 20.",
        "check": "Why does adding two input() results differ from adding two integers?",
    },
    {
        "title": "Classify a mark",
        "code": "mark = int(input())\nif mark < 0 or mark > 100:\n    print('Invalid')\nelif mark >= 50:\n    print('Pass')\nelse:\n    print('Review')",
        "cases": [("50\n", "Pass\n"), ("49\n", "Review\n"), ("101\n", "Invalid\n")],
        "trace": "At 0 the else branch runs, at 50 the pass branch runs, and the range check rejects 101.",
        "check": "Which branch runs at 0, 50 and 101?",
    },
    {
        "title": "Sum a fixed range",
        "code": "total = 0\nfor n in range(1, 6):\n    total += n\nprint(total)",
        "cases": [("", "15\n")],
        "trace": "The values are 1, 2, 3, 4 and 5. The running totals are 1, 3, 6, 10 and 15. The stop value 6 is excluded.",
        "check": "How would the result change if range(1, 5) were used?",
    },
    {
        "title": "Count down to zero",
        "code": "n = int(input())\nwhile n > 0:\n    print(n)\n    n -= 1",
        "cases": [("3\n", "3\n2\n1\n"), ("0\n", "")],
        "trace": "For 3, each iteration prints the current value and reduces it by one. For 0, the condition is false immediately.",
        "check": "What happens if the update is removed when n starts positive?",
    },
    {
        "title": "Average a nonempty list",
        "code": "marks = [12, 18, 15]\ntotal = 0\nfor mark in marks:\n    total += mark\nif len(marks) > 0:\n    print(total / len(marks))\nelse:\n    print('No marks')",
        "cases": [("", "15.0\n")],
        "trace": "The loop adds 12, 18 and 15 to give 45. There are three items, so true division gives 15.0. An empty list needs the other branch.",
        "check": "Why must the program check the list length before division?",
    },
    {
        "title": "Test parity using a remainder",
        "code": "n = int(input())\nif n % 2 == 0:\n    print('Even')\nelse:\n    print('Odd')",
        "cases": [("8\n", "Even\n"), ("7\n", "Odd\n"), ("0\n", "Even\n")],
        "trace": "A remainder of zero on division by 2 identifies an even integer. For 7 the remainder is 1, so it is odd. For 0 the remainder is 0, so it is even.",
        "check": "Predict the output for 7 and 0.",
    },
]


RECALL_PROMPTS = [
    "What does int(input()) change? Compare adding the strings '12' and '8' with adding the integers.",
    "A mark is invalid outside 0–100, a pass at 50 or above, and otherwise needs review. Classify 0, 50 and 101.",
    "What values does range(1, 6) produce, and what is their sum?",
    "A while loop prints n and subtracts 1 while n > 0. Trace n = 3 and n = 0.",
    "Find the mean of [12, 18, 15] using a loop. What should happen for an empty list?",
    "What does n % 2 == 0 test? Predict the result for 7 and 0.",
]


def publish():
    ledger = []
    academic = ["## Practical examination workbook",
                "Write each program yourself before checking the model. The input examples assume valid integer text. Test the supplied boundary cases as well as a typical value."]
    revision = ["## Practical revision guide"]
    recall = ["## Practical recall checklist"]
    for index, program in enumerate(PROGRAMS, 1):
        for stdin, expected in program["cases"]:
            result = subprocess.run([sys.executable, "-c", program["code"]], input=stdin,
                                    text=True, capture_output=True, timeout=3, check=True)
            if result.stdout != expected:
                raise ValueError(f"Unexpected output for {program['title']}")
        stdin, stdout = program["cases"][0]
        academic.extend([f"### {index}. {program['title']}", "Model solution",
                         "~~~python\n" + program["code"] + "\n~~~",
                         "Sample input\n\n~~~text\n" + (stdin.rstrip("\n") or "(none)") + "\n~~~",
                         "Expected output\n\n~~~text\n" + stdout.rstrip("\n") + "\n~~~",
                         program["trace"], "**Check** · " + program["check"]])
        revision.extend(["### " + program["title"], program["trace"],
                         "**Trace prompt** · " + program["check"]])
        recall.append("- **" + program["title"] + "** · " + RECALL_PROMPTS[index - 1])
    recall.extend(["## Check your recall", "\n".join("- " + p["trace"] for p in PROGRAMS)])
    for tier, parts in [("academic", academic), ("revision", revision), ("recall", recall)]:
        target = ROOT / "content/chapters" / (BASE + tier + ".md")
        front = target.read_text().split("---", 2)[1]
        body = ("---" + front + "---\n" + "\n\n".join(parts) +
                "\n\n## Source and scope\n\nSchool Python Content Manual, Entrar assignment 46, pages 3–72 and 75–85. Programs and inputs are original practice examples. Python language reference: [More control flow](https://docs.python.org/3/tutorial/controlflow.html), [data structures](https://docs.python.org/3/tutorial/datastructures.html), and [built-in functions](https://docs.python.org/3/library/functions.html).\n")
        target.write_text(body)
        ledger.append({"resourceId": BASE + tier, "sha256": hashlib.sha256(body.encode()).hexdigest(),
                       "academicStatus": "partial-source-review",
                       "sourceEvidence": ["Entrar assignment 46, Python Content Manual",
                                          "https://docs.python.org/3/tutorial/controlflow.html"],
                       "sourceReview": "Original practical examples executed against the listed inputs and outputs. Selected programming claims reviewed. Full independent edition certification remains pending."})
    (ROOT / "docs/qa/academic-excellence/ai-practical-ledger.json").write_text(
        json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")
    print("Published three editions. All program cases passed.")


if __name__ == "__main__":
    publish()
