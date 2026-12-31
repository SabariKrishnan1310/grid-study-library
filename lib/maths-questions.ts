import type { PracticeQuestion } from "./practice-data";

export const mathsQuestions: PracticeQuestion[] = [
  {
    "id": "grid-maths-number-systems-mcq",
    "subject": "Mathematics",
    "topic": "Number Systems",
    "chapter": "grade-9-maths-number-systems-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Which number is irrational?",
    "options": [
      "√2",
      "√9",
      "0.5",
      "−3"
    ],
    "answer": "√2",
    "explanation": "For 13/40, the denominator is 2³ × 5, so the decimal terminates. For 1/3, the denominator contains 3, so the decimal repeats.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-number-systems-written",
    "subject": "Mathematics",
    "topic": "Number Systems",
    "chapter": "grade-9-maths-number-systems-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Is √9 irrational?",
    "options": [],
    "answer": "No. √9 = 3, which is an integer and therefore rational.",
    "explanation": "No. √9 = 3, which is an integer and therefore rational.",
    "type": "Written response",
    "criteria": [
      "No. √9 = 3, which is an integer and therefore rational.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-polynomials-mcq",
    "subject": "Mathematics",
    "topic": "Polynomials",
    "chapter": "grade-9-maths-polynomials-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "If p(x) = x² − 5x + 6, what is p(2)?",
    "options": [
      "2",
      "4",
      "6",
      "0"
    ],
    "answer": "0",
    "explanation": "For p(x) = x² − 5x + 6, p(2) = 4 − 10 + 6 = 0. Therefore x − 2 is a factor. The full factorisation is (x − 2)(x − 3).",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-polynomials-written",
    "subject": "Mathematics",
    "topic": "Polynomials",
    "chapter": "grade-9-maths-polynomials-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Find the remainder when x² + 2x + 3 is divided by x − 1.",
    "options": [],
    "answer": "Use p(1) = 1 + 2 + 3 = 6.",
    "explanation": "Use p(1) = 1 + 2 + 3 = 6.",
    "type": "Written response",
    "criteria": [
      "Use p(1) = 1 + 2 + 3 = 6.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-triangles-mcq",
    "subject": "Mathematics",
    "topic": "Triangles",
    "chapter": "grade-9-maths-triangles-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Which congruence test uses two sides and the included angle?",
    "options": [
      "AAA",
      "SSS",
      "SAS",
      "SSA"
    ],
    "answer": "SAS",
    "explanation": "SAS applies because the equal angle lies between the two given sides.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-triangles-written",
    "subject": "Mathematics",
    "topic": "Triangles",
    "chapter": "grade-9-maths-triangles-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Two sides and their included angle are equal in two triangles. Which test applies?",
    "options": [],
    "answer": "SAS applies because the equal angle lies between the two given sides.",
    "explanation": "SAS applies because the equal angle lies between the two given sides.",
    "type": "Written response",
    "criteria": [
      "SAS applies because the equal angle lies between the two given sides.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-quadrilaterals-mcq",
    "subject": "Mathematics",
    "topic": "Quadrilaterals",
    "chapter": "grade-9-maths-quadrilaterals-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Adjacent angles of a parallelogram are x and 2x. Find x.",
    "options": [
      "120°",
      "60°",
      "45°",
      "90°"
    ],
    "answer": "60°",
    "explanation": "If adjacent angles of a parallelogram are x and 2x, then x + 2x = 180°. Thus x = 60° and 2x = 120°. Opposite angles repeat these values.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-quadrilaterals-written",
    "subject": "Mathematics",
    "topic": "Quadrilaterals",
    "chapter": "grade-9-maths-quadrilaterals-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "What is always true of the diagonals of a parallelogram?",
    "options": [],
    "answer": "They bisect each other. They need not have equal lengths.",
    "explanation": "They bisect each other. They need not have equal lengths.",
    "type": "Written response",
    "criteria": [
      "They bisect each other. They need not have equal lengths.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-surface-area-volume-mcq",
    "subject": "Mathematics",
    "topic": "Surface Areas and Volumes",
    "chapter": "grade-9-maths-surface-area-volume-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "A cylinder has r = 3 cm and h = 5 cm. Find its volume.",
    "options": [
      "45π cm³",
      "30π cm³",
      "48π cm³",
      "15π cm³"
    ],
    "answer": "45π cm³",
    "explanation": "A cylinder of radius 3 cm and height 5 cm has volume π × 3² × 5 = 45π cm³. Its total surface area is 2π × 3 × (5 + 3) = 48π cm².",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-surface-area-volume-written",
    "subject": "Mathematics",
    "topic": "Surface Areas and Volumes",
    "chapter": "grade-9-maths-surface-area-volume-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "What is the curved area of a cylinder of radius 2 cm and height 4 cm?",
    "options": [],
    "answer": "2πrh = 2π × 2 × 4 = 16π cm².",
    "explanation": "2πrh = 2π × 2 × 4 = 16π cm².",
    "type": "Written response",
    "criteria": [
      "2πrh = 2π × 2 × 4 = 16π cm².",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-coordinates-mcq",
    "subject": "Mathematics",
    "topic": "Orienting Yourself: The Use of Coordinates",
    "chapter": "grade-9-maths-coordinates-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Which quadrant contains (−3, 2)?",
    "options": [
      "I",
      "III",
      "IV",
      "II"
    ],
    "answer": "II",
    "explanation": "A(−2, 3) and B(4, 3) lie on the same horizontal line. The distance is |4 − (−2)| = 6 units.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-coordinates-written",
    "subject": "Mathematics",
    "topic": "Orienting Yourself: The Use of Coordinates",
    "chapter": "grade-9-maths-coordinates-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Which quadrant contains (4, −2)?",
    "options": [],
    "answer": "Quadrant IV because x is positive and y is negative.",
    "explanation": "Quadrant IV because x is positive and y is negative.",
    "type": "Written response",
    "criteria": [
      "Quadrant IV because x is positive and y is negative.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-circles-mcq",
    "subject": "Mathematics",
    "topic": "I’m Up and Down, and Round and Round",
    "chapter": "grade-9-maths-circles-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "A radius of 5 cm is perpendicular to a chord at a distance of 3 cm from the centre. Find the chord length.",
    "options": [
      "6 cm",
      "10 cm",
      "8 cm",
      "4 cm"
    ],
    "answer": "8 cm",
    "explanation": "A circle has radius 5 cm. A perpendicular from its centre to a chord is 3 cm. Half the chord is √(5² − 3²) = 4 cm, so the chord is 8 cm.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-circles-written",
    "subject": "Mathematics",
    "topic": "I’m Up and Down, and Round and Round",
    "chapter": "grade-9-maths-circles-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A central angle is 120°. Find the angle on the opposite arc subtending it.",
    "options": [],
    "answer": "The inscribed angle is half of 120°, or 60°.",
    "explanation": "The inscribed angle is half of 120°, or 60°.",
    "type": "Written response",
    "criteria": [
      "The inscribed angle is half of 120°, or 60°.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-probability-mcq",
    "subject": "Mathematics",
    "topic": "The Mathematics of Maybe: Introduction to Probability",
    "chapter": "grade-9-maths-probability-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "A fair die is rolled. Find P(result greater than 4).",
    "options": [
      "2/3",
      "1/3",
      "1/6",
      "1/2"
    ],
    "answer": "1/3",
    "explanation": "A bag contains 3 red and 2 blue identical-size counters. One random draw gives P(red) = 3/5 and P(blue) = 2/5. Their probabilities sum to 1.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-probability-written",
    "subject": "Mathematics",
    "topic": "The Mathematics of Maybe: Introduction to Probability",
    "chapter": "grade-9-maths-probability-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A fair die is rolled. What is P(number greater than 4)?",
    "options": [],
    "answer": "The favourable outcomes are 5 and 6, so P = 2/6 = 1/3.",
    "explanation": "The favourable outcomes are 5 and 6, so P = 2/6 = 1/3.",
    "type": "Written response",
    "criteria": [
      "The favourable outcomes are 5 and 6, so P = 2/6 = 1/3.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-sequences-mcq",
    "subject": "Mathematics",
    "topic": "Predicting What Comes Next: Exploring Sequences",
    "chapter": "grade-9-maths-sequences-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Find the tenth term of 4, 7, 10, 13, …",
    "options": [
      "31",
      "30",
      "34",
      "27"
    ],
    "answer": "31",
    "explanation": "For 4, 7, 10, 13, the common difference is 3. The tenth term is 4 + 9 × 3 = 31. The next term is 16.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-sequences-written",
    "subject": "Mathematics",
    "topic": "Predicting What Comes Next: Exploring Sequences",
    "chapter": "grade-9-maths-sequences-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Find the sixth term of 2, 6, 18, 54, …",
    "options": [],
    "answer": "The ratio is 3. The sixth term is 2 × 3⁵ = 486.",
    "explanation": "The ratio is 3. The sixth term is 2 × 3⁵ = 486.",
    "type": "Written response",
    "criteria": [
      "The ratio is 3. The sixth term is 2 × 3⁵ = 486.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-propositions-mcq",
    "subject": "Mathematics",
    "topic": "Propositions and their Converses",
    "chapter": "grade-9-maths-propositions-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "What is the converse of “If n is divisible by 4, then n is even”?",
    "options": [
      "If n is odd, then n is divisible by 4",
      "If n is divisible by 4, then n is odd",
      "If n is not even, then n is not divisible by 4",
      "If n is even, then n is divisible by 4"
    ],
    "answer": "If n is even, then n is divisible by 4",
    "explanation": "A square is a rectangle. The converse says every rectangle is a square. A rectangle with sides 2 and 3 is a counterexample.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-propositions-written",
    "subject": "Mathematics",
    "topic": "Propositions and their Converses",
    "chapter": "grade-9-maths-propositions-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Is the converse of “every square is a rectangle” true?",
    "options": [],
    "answer": "No. A rectangle with unequal adjacent sides is not a square.",
    "explanation": "No. A rectangle with unequal adjacent sides is not a square.",
    "type": "Written response",
    "criteria": [
      "No. A rectangle with unequal adjacent sides is not a square.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-data-mcq",
    "subject": "Mathematics",
    "topic": "How Quantities Combine: Understanding Data",
    "chapter": "grade-9-maths-data-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Find the mean of 2, 3, 3, 8.",
    "options": [
      "6",
      "8",
      "4",
      "3"
    ],
    "answer": "4",
    "explanation": "For 2, 3, 3, 8, the mean is 16/4 = 4, median is 3, mode is 3 and range is 6. The value 8 pulls the mean above the median.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-data-written",
    "subject": "Mathematics",
    "topic": "How Quantities Combine: Understanding Data",
    "chapter": "grade-9-maths-data-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Find the median of 2, 5, 7, 10.",
    "options": [],
    "answer": "The two middle values are 5 and 7. Their average is 6.",
    "explanation": "The two middle values are 5 and 7. Their average is 6.",
    "type": "Written response",
    "criteria": [
      "The two middle values are 5 and 7. Their average is 6.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-two-variables-mcq",
    "subject": "Mathematics",
    "topic": "Two Variables, One Line",
    "chapter": "grade-9-maths-two-variables-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Which point satisfies 2x + y = 6?",
    "options": [
      "(3, 2)",
      "(1, 4)",
      "(1, 3)",
      "(2, 3)"
    ],
    "answer": "(1, 4)",
    "explanation": "For 2x + y = 6, x = 1 gives y = 4. The point (1, 4) is a solution because 2(1) + 4 = 6. The point (2, 3) is not.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-two-variables-written",
    "subject": "Mathematics",
    "topic": "Two Variables, One Line",
    "chapter": "grade-9-maths-two-variables-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Does (3, 1) satisfy x + y = 4?",
    "options": [],
    "answer": "Yes. Substitution gives 3 + 1 = 4.",
    "explanation": "Yes. Substitution gives 3 + 1 = 4.",
    "type": "Written response",
    "criteria": [
      "Yes. Substitution gives 3 + 1 = 4.",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-perimeter-area-mcq",
    "subject": "Mathematics",
    "topic": "Measuring Space: Perimeter and Area",
    "chapter": "grade-9-maths-perimeter-area-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Find the area of a triangle with base 8 cm and height 5 cm.",
    "options": [
      "20 cm²",
      "40 cm²",
      "26 cm²",
      "13 cm²"
    ],
    "answer": "20 cm²",
    "explanation": "A 10 cm by 6 cm rectangle has a 2 cm by 3 cm rectangular cut-out. The remaining area is 60 − 6 = 54 cm². The perimeter depends on where the cut-out lies.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-perimeter-area-written",
    "subject": "Mathematics",
    "topic": "Measuring Space: Perimeter and Area",
    "chapter": "grade-9-maths-perimeter-area-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Find the area of a triangle with base 8 cm and perpendicular height 5 cm.",
    "options": [],
    "answer": "Area = ½ × 8 × 5 = 20 cm².",
    "explanation": "Area = ½ × 8 × 5 = 20 cm².",
    "type": "Written response",
    "criteria": [
      "Area = ½ × 8 × 5 = 20 cm².",
      "Show the relevant rule or reasoning and check the result."
    ]
  }
];
