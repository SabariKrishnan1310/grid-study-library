import type { PracticeQuestion } from "./practice-data";

export const aiQuestions: PracticeQuestion[] = [
  {
    "id": "grid-ai-project-mcq",
    "subject": "Artificial Intelligence",
    "topic": "AI Reflection, Project Cycle and Ethics",
    "chapter": "grade-9-ai-project-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "A detector flags a sound tap as leaking. If leaking is the positive class, what is this outcome?",
    "options": [
      "True positive",
      "False positive",
      "True negative",
      "False negative"
    ],
    "answer": "False positive",
    "explanation": "The prediction is positive, but the actual tap is not leaking. This is a false positive.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-project-written",
    "subject": "Artificial Intelligence",
    "topic": "AI Reflection, Project Cycle and Ethics",
    "chapter": "grade-9-ai-project-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A school wants to use an AI system to grade essays. Identify one fairness risk, one way to test for it and one way to review disputed grades.",
    "options": [],
    "answer": "A model trained on unrepresentative essays may penalise some writing styles unfairly. Evaluate it on representative essays, review errors across groups and provide human review of disputed grades.",
    "explanation": "A model trained on unrepresentative essays may penalise some writing styles unfairly. Evaluate it on representative essays, review errors across groups and provide human review of disputed grades.",
    "type": "Written response",
    "criteria": [
      "Identify a plausible fairness risk linked to the training data or grading process.",
      "Describe a practical check using representative essays or error comparisons.",
      "Explain how human review or an appeal can address errors."
    ]
  },
  {
    "id": "grid-ai-data-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Data Literacy",
    "chapter": "grade-9-ai-data-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "A school surveys students using an online form only. Which group may be underrepresented?",
    "options": [
      "Students without internet access",
      "Students who submit the form",
      "Students with reliable internet",
      "Students who read the questions"
    ],
    "answer": "Students without internet access",
    "explanation": "An online-only form can exclude students without internet access. Offer another response method and check representation.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-data-written",
    "subject": "Artificial Intelligence",
    "topic": "Data Literacy",
    "chapter": "grade-9-ai-data-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A bar chart compares library visits of 90 and 100 in two months, but its vertical axis starts at 85. Explain how the display may mislead and suggest a correction.",
    "options": [],
    "answer": "The truncated axis makes the second bar appear much larger even though the difference is 10 visits. Use a zero baseline for bars and label the axis and units clearly.",
    "explanation": "The truncated axis makes the second bar appear much larger even though the difference is 10 visits. Use a zero baseline for bars and label the axis and units clearly.",
    "type": "Written response",
    "criteria": [
      "Identify the truncated vertical axis.",
      "State that the actual difference is 10 visits.",
      "Recommend a zero baseline and clear axis units for the bar chart."
    ]
  },
  {
    "id": "grid-ai-math-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Mathematics for AI: Statistics and Probability",
    "chapter": "grade-9-ai-math-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "A bag contains one red, two blue and one green marble. If every marble is equally likely to be drawn, what is P(blue)?",
    "options": [
      "1/4",
      "3/4",
      "1/2",
      "1/3"
    ],
    "answer": "1/2",
    "explanation": "Two of the four equally likely marbles are blue, so P(blue) = 2/4 = 1/2. The colours are not equally likely.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-math-written",
    "subject": "Artificial Intelligence",
    "topic": "Mathematics for AI: Statistics and Probability",
    "chapter": "grade-9-ai-math-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "For 5, 10, 10, 15, 20 minutes, find the mean and median. Explain what happens if 20 is replaced by 70.",
    "options": [],
    "answer": "The mean is 60/5 = 12 minutes and the median is 10 minutes. Replacing 20 with 70 gives a mean of 110/5 = 22 minutes; the median remains 10 minutes.",
    "explanation": "The mean is 60/5 = 12 minutes and the median is 10 minutes. Replacing 20 with 70 gives a mean of 110/5 = 22 minutes; the median remains 10 minutes.",
    "type": "Written response",
    "criteria": [
      "Mean 60/5 = 12 minutes and median 10 minutes.",
      "New mean 110/5 = 22 minutes and median 10 minutes.",
      "Explain that the extreme value shifts the mean more in this example."
    ]
  },
  {
    "id": "grid-ai-generative-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Generative Artificial Intelligence",
    "chapter": "grade-9-ai-generative-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "In a GAN, which part learns to distinguish generated samples from training samples?",
    "options": [
      "Output file",
      "Discriminator",
      "Generator",
      "Prompt"
    ],
    "answer": "Discriminator",
    "explanation": "The discriminator learns to distinguish generated samples from training samples. The generator produces samples.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-generative-written",
    "subject": "Artificial Intelligence",
    "topic": "Generative Artificial Intelligence",
    "chapter": "grade-9-ai-generative-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "A photograph shared online appears to show a school event. Explain two checks before sharing it as evidence.",
    "options": [],
    "answer": "Check the image source and seek independent corroboration. A realistic image can be generated, so appearance alone cannot establish that the event happened.",
    "explanation": "Check the image source and seek independent corroboration. A realistic image can be generated, so appearance alone cannot establish that the event happened.",
    "type": "Written response",
    "criteria": [
      "Check the source of the image.",
      "Seek independent corroboration of the event.",
      "Explain that realistic generated images can be misleading."
    ]
  },
  {
    "id": "grid-ai-python-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Introduction to Python",
    "chapter": "grade-9-ai-python-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "What does input() return in Python 3?",
    "options": [
      "A string",
      "An integer in every case",
      "A Boolean",
      "A list"
    ],
    "answer": "A string",
    "explanation": "input() returns the entered text as a string. Convert it with int() when an integer is needed.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-python-written",
    "subject": "Artificial Intelligence",
    "topic": "Introduction to Python",
    "chapter": "grade-9-ai-python-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Trace a loop starting with total = 0. For each n in range(1, 5), add n to total only when n % 2 == 0. What does print(total) show after the loop?",
    "options": [],
    "answer": "The range supplies 1, 2, 3 and 4. Only 2 and 4 are even, so total changes from 0 to 2 to 6. The program prints 6.",
    "explanation": "The range supplies 1, 2, 3 and 4. Only 2 and 4 are even, so total changes from 0 to 2 to 6. The program prints 6.",
    "type": "Written response",
    "criteria": [
      "The range supplies 1, 2, 3 and 4. Only 2 and 4 are even, so total changes from 0 to 2 to 6. The program prints 6.",
      "Explain the connection to the question using the unit’s terminology."
    ]
  },
  {
    "id": "grid-ai-self-management-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Self-Management Skills",
    "chapter": "grade-9-ai-self-management-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Which goal is measurable?",
    "options": [
      "Study much more someday",
      "Become perfect",
      "Try harder",
      "Solve ten questions by Friday"
    ],
    "answer": "Solve ten questions by Friday",
    "explanation": "It includes a result that can be checked, such as completing ten questions and reviewing the errors.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-self-management-written",
    "subject": "Artificial Intelligence",
    "topic": "Self-Management Skills",
    "chapter": "grade-9-ai-self-management-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "What makes a goal measurable?",
    "options": [],
    "answer": "It includes a result that can be checked, such as completing ten questions and reviewing the errors.",
    "explanation": "It includes a result that can be checked, such as completing ten questions and reviewing the errors.",
    "type": "Written response",
    "criteria": [
      "It includes a result that can be checked, such as completing ten questions and reviewing the errors.",
      "Explain the connection to the question using the unit’s terminology."
    ]
  },
  {
    "id": "grid-ai-ict-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Information and Communication Technology Skills",
    "chapter": "grade-9-ai-ict-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "What helps prevent accidental disclosure in a shared folder?",
    "options": [
      "Disabling updates",
      "Opening every attachment",
      "Reviewing access permissions",
      "Sharing the password"
    ],
    "answer": "Reviewing access permissions",
    "explanation": "Permissions determine who can view or edit a file. Checking them reduces accidental disclosure or unwanted changes.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-ict-written",
    "subject": "Artificial Intelligence",
    "topic": "Information and Communication Technology Skills",
    "chapter": "grade-9-ai-ict-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Why check sharing permissions?",
    "options": [],
    "answer": "Permissions determine who can view or edit a file. Checking them reduces accidental disclosure or unwanted changes.",
    "explanation": "Permissions determine who can view or edit a file. Checking them reduces accidental disclosure or unwanted changes.",
    "type": "Written response",
    "criteria": [
      "Permissions determine who can view or edit a file. Checking them reduces accidental disclosure or unwanted changes.",
      "Explain the connection to the question using the unit’s terminology."
    ]
  },
  {
    "id": "grid-ai-entrepreneurship-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Entrepreneurship Skills",
    "chapter": "grade-9-ai-entrepreneurship-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Revenue is ₹500 and costs are ₹350. What is profit?",
    "options": [
      "₹50",
      "₹150",
      "₹850",
      "₹350"
    ],
    "answer": "₹150",
    "explanation": "Subtract total relevant costs from revenue. A negative result indicates a loss.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-entrepreneurship-written",
    "subject": "Artificial Intelligence",
    "topic": "Entrepreneurship Skills",
    "chapter": "grade-9-ai-entrepreneurship-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "How is profit calculated?",
    "options": [],
    "answer": "Subtract total relevant costs from revenue. A negative result indicates a loss.",
    "explanation": "Subtract total relevant costs from revenue. A negative result indicates a loss.",
    "type": "Written response",
    "criteria": [
      "Subtract total relevant costs from revenue. A negative result indicates a loss.",
      "Explain the connection to the question using the unit’s terminology."
    ]
  },
  {
    "id": "grid-ai-green-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Green Skills",
    "chapter": "grade-9-ai-green-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "Why record energy use before an intervention?",
    "options": [
      "To establish a baseline",
      "To avoid measuring later",
      "To guarantee a saving",
      "To replace all comparisons"
    ],
    "answer": "To establish a baseline",
    "explanation": "A baseline makes it possible to assess whether the change reduced resource use. Comparable conditions help interpret the result.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-green-written",
    "subject": "Artificial Intelligence",
    "topic": "Green Skills",
    "chapter": "grade-9-ai-green-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Why measure use before and after a change?",
    "options": [],
    "answer": "A baseline makes it possible to assess whether the change reduced resource use. Comparable conditions help interpret the result.",
    "explanation": "A baseline makes it possible to assess whether the change reduced resource use. Comparable conditions help interpret the result.",
    "type": "Written response",
    "criteria": [
      "A baseline makes it possible to assess whether the change reduced resource use. Comparable conditions help interpret the result.",
      "Explain the connection to the question using the unit’s terminology."
    ]
  },
  {
    "id": "grid-ai-communication-mcq",
    "subject": "Artificial Intelligence",
    "topic": "Communication Skills",
    "chapter": "grade-9-ai-communication-reviewed-grid-academic",
    "difficulty": "Standard",
    "prompt": "What closes the communication loop?",
    "options": [
      "A louder voice",
      "A longer message",
      "A new device",
      "Feedback"
    ],
    "answer": "Feedback",
    "explanation": "Feedback helps the sender check whether the receiver understood the message and allows clarification.",
    "type": "MCQ"
  },
  {
    "id": "grid-ai-communication-written",
    "subject": "Artificial Intelligence",
    "topic": "Communication Skills",
    "chapter": "grade-9-ai-communication-reviewed-grid-academic",
    "difficulty": "Challenge",
    "prompt": "Why is feedback important?",
    "options": [],
    "answer": "Feedback helps the sender check whether the receiver understood the message and allows clarification.",
    "explanation": "Feedback helps the sender check whether the receiver understood the message and allows clarification.",
    "type": "Written response",
    "criteria": [
      "Feedback helps the sender check whether the receiver understood the message and allows clarification.",
      "Explain the connection to the question using the unit’s terminology."
    ]
  }
];
