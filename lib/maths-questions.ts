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
    "explanation": "√2 is irrational. The other choices are 3, 1/2 and −3, all rational.",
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
    "explanation": "Substitute x = 2: p(2) = 4 − 10 + 6 = 0.",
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
    "explanation": "SAS uses two sides and their included angle. SSA does not generally establish congruence.",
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
    "explanation": "Adjacent angles of a parallelogram sum to 180°. Thus x + 2x = 180° and x = 60°.",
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
    "explanation": "Cylinder volume is πr²h = π × 3² × 5 = 45π cm³.",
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
    "prompt": "What is the distance between A(−2, 1) and B(4, 9)?",
    "options": [
      "8 units",
      "10 units",
      "14 units",
      "100 units"
    ],
    "answer": "10 units",
    "explanation": "The changes are 6 and 8. The distance is √(6² + 8²) = 10 units.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-coordinates-written",
    "subject": "Mathematics",
    "topic": "Orienting Yourself: The Use of Coordinates",
    "chapter": "grade-9-maths-coordinates-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Reflect P(−4, 3) in the x-axis. Explain which coordinate changes and check the distance from the origin.",
    "options": [],
    "answer": "The reflection is (−4, −3). The x-coordinate stays fixed and y changes sign. Both points are 5 units from the origin.",
    "explanation": "The reflection is (−4, −3). The x-coordinate stays fixed and y changes sign. Both points are 5 units from the origin.",
    "type": "Written response",
    "criteria": [
      "Changes y to −3 while retaining x = −4.",
      "Checks √(16 + 9) = 5 for both points."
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
    "explanation": "The perpendicular from the centre bisects the chord. Half the chord is √(5² − 3²) = 4 cm, so the chord is 8 cm.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-circles-written",
    "subject": "Mathematics",
    "topic": "I’m Up and Down, and Round and Round",
    "chapter": "grade-9-maths-circles-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A minor arc has a central angle of 120°. Find the inscribed angle intercepting that minor arc.",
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
    "prompt": "A survey finds 18 of 60 students cycle to school. What is the observed proportion?",
    "options": [
      "0.18",
      "0.3",
      "0.6",
      "3"
    ],
    "answer": "0.3",
    "explanation": "The observed proportion is 18/60 = 0.3, or 30%. It estimates the population proportion only if the sample is representative.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-probability-written",
    "subject": "Mathematics",
    "topic": "The Mathematics of Maybe: Introduction to Probability",
    "chapter": "grade-9-maths-probability-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A bag contains two blue counters and one red counter. Draw twice with replacement, mixing each time. Find the probability of one counter of each colour and explain your method.",
    "options": [],
    "answer": "Blue then red has probability (2/3)(1/3) = 2/9. Red then blue also has probability 2/9. Add the disjoint paths to get 4/9.",
    "explanation": "Blue then red has probability (2/3)(1/3) = 2/9. Red then blue also has probability 2/9. Add the disjoint paths to get 4/9.",
    "type": "Written response",
    "criteria": [
      "Identify the two paths, blue-red and red-blue.",
      "Calculate 2/9 for each path using replacement.",
      "Add the disjoint probabilities to obtain 4/9."
    ]
  },
  {
    "id": "grid-maths-sequences-mcq",
    "subject": "Mathematics",
    "topic": "Predicting What Comes Next: Exploring Sequences",
    "chapter": "grade-9-maths-sequences-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "An arithmetic sequence starts 5, 8, 11, 14. What is its 12th term?",
    "options": [
      "35",
      "38",
      "41",
      "36"
    ],
    "answer": "38",
    "explanation": "The common difference is 3. The 12th term is 5 + 11 × 3 = 38.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-sequences-written",
    "subject": "Mathematics",
    "topic": "Predicting What Comes Next: Exploring Sequences",
    "chapter": "grade-9-maths-sequences-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Find the seventh term of 81, 27, 9, … and explain the common ratio.",
    "options": [],
    "answer": "The ratio is 1/3. The seventh term is 81 × (1/3)⁶ = 1/9.",
    "explanation": "The ratio is 1/3. The seventh term is 81 × (1/3)⁶ = 1/9.",
    "type": "Written response",
    "criteria": [
      "Identifies r = 1/3.",
      "Uses aₙ = arⁿ⁻¹ with n = 7.",
      "Simplifies 81/729 to 1/9."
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
    "explanation": "The converse exchanges the hypothesis and conclusion. The converse is a statement to test, and n = 2 disproves it.",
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
    "prompt": "Twelve students have a mean score of 60 and eight have a mean score of 75. What is the mean for all 20?",
    "options": [
      "67.5",
      "66",
      "70",
      "135"
    ],
    "answer": "66",
    "explanation": "The total is 12 × 60 + 8 × 75 = 1,320. Divide by 20 to get 66.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-data-written",
    "subject": "Mathematics",
    "topic": "How Quantities Combine: Understanding Data",
    "chapter": "grade-9-maths-data-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Twelve students average 60. A second group averages 75. If the combined mean is 69, how many students are in the second group?",
    "options": [],
    "answer": "Let n be the second group size. 720 + 75n = 69(12 + n), so 6n = 108 and n = 18. The total 2,070 divided by 30 is 69.",
    "explanation": "Let n be the second group size. 720 + 75n = 69(12 + n), so 6n = 108 and n = 18. The total 2,070 divided by 30 is 69.",
    "type": "Written response",
    "criteria": [
      "Uses totals 720 and 75n.",
      "Sets 720 + 75n = 69(12 + n).",
      "Solves n = 18 and checks the combined mean."
    ]
  },
  {
    "id": "grid-maths-two-variables-mcq",
    "subject": "Mathematics",
    "topic": "Two Variables, One Line",
    "chapter": "grade-9-maths-two-variables-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "What is the slope of the line 2x + y = 6?",
    "options": [
      "2",
      "−2",
      "6",
      "−6"
    ],
    "answer": "−2",
    "explanation": "Rearrange to y = −2x + 6. The coefficient of x is the slope.",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-two-variables-written",
    "subject": "Mathematics",
    "topic": "Two Variables, One Line",
    "chapter": "grade-9-maths-two-variables-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Solve x + y = 7 and 2x − y = 2. Check the solution in both equations.",
    "options": [],
    "answer": "Adding the equations gives 3x = 9, so x = 3. Then y = 4. The checks are 3 + 4 = 7 and 6 − 4 = 2.",
    "explanation": "Adding the equations gives 3x = 9, so x = 3. Then y = 4. The checks are 3 + 4 = 7 and 6 − 4 = 2.",
    "type": "Written response",
    "criteria": [
      "Eliminates y to obtain 3x = 9.",
      "Finds x = 3 and y = 4.",
      "Checks both original equations."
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
    "explanation": "Triangle area = base × perpendicular height / 2 = 8 × 5 / 2 = 20 cm².",
    "type": "MCQ"
  },
  {
    "id": "grid-maths-perimeter-area-written",
    "subject": "Mathematics",
    "topic": "Measuring Space: Perimeter and Area",
    "chapter": "grade-9-maths-perimeter-area-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Find the area of a 90° sector of radius 6 cm.",
    "options": [],
    "answer": "A = (90/360) × π × 6² = 9π cm².",
    "explanation": "A = (90/360) × π × 6² = 9π cm².",
    "type": "Written response",
    "criteria": [
      "A = (90/360) × π × 6² = 9π cm².",
      "Show the relevant rule or reasoning and check the result."
    ]
  },
  {
    "id": "grid-maths-probability-two-bag",
    "subject": "Mathematics",
    "topic": "The Mathematics of Maybe: Introduction to Probability",
    "chapter": "grade-9-maths-probability-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "One card is drawn from each of two bags. The first holds 1, 3, 5, 7 and the second holds 2, 4, 6. Each card is equally likely within its bag. Find P(sum = 9) and explain using a tree or ordered pairs.",
    "options": [],
    "answer": "There are 4 × 3 = 12 equally likely pairs. The pairs (3, 6), (5, 4) and (7, 2) sum to 9. The probability is 3/12 = 1/4.",
    "explanation": "There are 4 × 3 = 12 equally likely pairs. The pairs (3, 6), (5, 4) and (7, 2) sum to 9. The probability is 3/12 = 1/4.",
    "type": "Written response",
    "criteria": [
      "Count 12 equally likely ordered pairs.",
      "Identify (3, 6), (5, 4) and (7, 2).",
      "Calculate 3/12 = 1/4."
    ]
  },
  {
    "id": "grid-maths-probability-table",
    "subject": "Mathematics",
    "topic": "The Mathematics of Maybe: Introduction to Probability",
    "chapter": "grade-9-maths-probability-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A travel survey has 2,000 respondents. Each chose exactly one preferred mode: train, aeroplane, bus or private car. Of these, 180 are over 50 and prefer trains. Under 30, 250 prefer trains, 300 aeroplanes and 100 buses. Find the probabilities of selecting someone over 50 who prefers trains and someone under 30 who does not prefer a private car.",
    "options": [],
    "answer": "Over 50 and train is 180/2,000 = 9/100. Under 30 and not private car is (250 + 300 + 100)/2,000 = 650/2,000 = 13/40.",
    "explanation": "Over 50 and train is 180/2,000 = 9/100. Under 30 and not private car is (250 + 300 + 100)/2,000 = 650/2,000 = 13/40.",
    "type": "Written response",
    "criteria": [
      "Use 2,000 as the denominator for both events.",
      "Calculate 180/2,000 = 9/100.",
      "Calculate (250 + 300 + 100)/2,000 = 13/40."
    ]
  }
];
