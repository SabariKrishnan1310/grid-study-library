import { questions } from "./practice-data.ts";

export type SamplePaper = {
  id: string;
  title: string;
  minutes: number;
  instructions: string;
  sections: { title: string; questionIds: string[] }[];
};

const ids = (numbers: number[]) => numbers.map((n) => "grid-practice-" + n);

// Original practice sets drawn from the GRID bank. Each response is worth
// one mark. IDs are explicit so the same paper is reproducible on every visit.
export const samplePapers: SamplePaper[] = [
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
