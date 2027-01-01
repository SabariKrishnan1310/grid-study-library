import { questions } from "./practice-data.ts";

export type SamplePaper = {
  id: string;
  title: string;
  minutes: number;
  instructions: string;
  sections: { title: string; questionIds: string[] }[];
};

const ids = (numbers: number[]) => numbers.map((n) => "grid-practice-" + n);
const extra = (numbers: number[]) => numbers.map((n) => "grid-extra-" + n);
const written = (numbers: number[]) => numbers.map((n) => "grid-written-" + n);

// Original practice sets drawn from the GRID bank. Objective items carry one
// mark and written items carry one mark per self-check criterion.
// Explicit IDs keep each paper reproducible on every visit.
export const samplePapers: SamplePaper[] = [
  {
    id: "preparatory-science",
    title: "Preparatory · Science practice",
    minutes: 25,
    instructions:
      "Answer all questions. Section A carries one mark per question. In Section B show your reasoning and use the criteria after submission to mark your work.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: extra([1, 2, 3, 4, 5, 6, 7, 8]),
      },
      {
        title: "Section B · Written responses",
        questionIds: written([4, 5, 6, 7, 8, 9, 10]),
      },
    ],
  },
  {
    id: "annual-advanced-mathematics",
    title: "Annual · Mathematics extension practice",
    minutes: 25,
    instructions:
      "Show working in Section B. Check domains and explain your reasoning. This is an original practice paper.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: extra([11, 12, 13, 14, 15]),
      },
      {
        title: "Section B · Written responses",
        questionIds: written([12, 13, 14, 15]),
      },
    ],
  },
  {
    id: "annual-english",
    title: "Annual · English practice",
    minutes: 25,
    instructions:
      "Choose the best option in Section A. Write complete responses in Section B and compare them with the marking criteria after submission.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: extra([24, 25, 26, 27]),
      },
      {
        title: "Section B · Written responses",
        questionIds: [...written([1, 2, 3, 24, 25]), "grid-literature-english-my-childhood-written-1", ...written([27])],
      },
    ],
  },
  {
    id: "annual-ai",
    title: "Annual · AI theory and Python practice",
    minutes: 20,
    instructions:
      "Answer all questions. Trace the Python expressions and explain your answers in Section B.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: extra([28, 29, 30, 31]),
      },
      {
        title: "Section B · Written responses",
        questionIds: written([28, 29, 30]),
      },
    ],
  },
  {
    id: "annual-social-science",
    title: "Annual · Social Science practice",
    minutes: 25,
    instructions:
      "Answer each question. This practice set samples history, geography, civics and economics. Use the criteria to self-mark Section B.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: ["grid-social-1-mcq-1", "grid-social-2-mcq-2", "grid-social-3-mcq-3", "grid-social-4-mcq-1", "grid-social-6-mcq-1", "grid-social-8-mcq-3"],
      },
      {
        title: "Section B · Written responses",
        questionIds: ["grid-social-2-written", "grid-social-3-written", "grid-social-4-written", "grid-social-6-written", "grid-social-8-written"],
      },
    ],
  },
  {
    id: "science-foundations",
    title: "Science · Foundations practice",
    minutes: 15,
    instructions:
      "Answer every question. Select one option in Section A and supply the missing word or value in Section B.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: ids([6, 8, 10, 11, 36, 41, 42]),
      },
      {
        title: "Section B · Short responses",
        questionIds: ids([7, 9, 12, 37, 38, 39, 40, 43]),
      },
    ],
  },
  {
    id: "mathematics-foundations",
    title: "Mathematics · Foundations practice",
    minutes: 15,
    instructions:
      "Answer every question. Use the units requested in the question.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: ids([1, 2, 3, 4, 5, 32, 35]),
      },
      { title: "Section B · Short responses", questionIds: ids([31, 33, 34]) },
    ],
  },
  {
    id: "english-grammar",
    title: "English · Grammar practice",
    minutes: 15,
    instructions:
      "Choose the best answer or complete each sentence as instructed.",
    sections: [
      {
        title: "Section A · Multiple choice",
        questionIds: ids([20, 22, 23, 24, 26, 28, 52, 53, 55, 57]),
      },
      {
        title: "Section B · Short responses",
        questionIds: ids([21, 25, 27, 54, 56]),
      },
    ],
  },
];

export function questionMarks(question: (typeof questions)[number]) {
  return question.type === "Written response"
    ? question.criteria?.length || 1
    : 1;
}

export function paperMarks(paper: SamplePaper) {
  return paperQuestions(paper).reduce(
    (sum, question) => sum + questionMarks(question),
    0,
  );
}

export function paperQuestions(paper: SamplePaper) {
  const byId = new Map(questions.map((q) => [q.id, q]));
  return paper.sections.flatMap((section) =>
    section.questionIds.map((id) => {
      const question = byId.get(id);
      if (!question) throw new Error("Unknown paper question: " + id);
      return question;
    }),
  );
}
