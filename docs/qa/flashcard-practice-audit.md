# Flashcard and examination practice review

## Findings and changes

- Multiple-choice flashcards previously displayed only the prompt. Questions
  that ask a learner to choose a sentence had no choices to inspect. The card
  front now includes all choices in their original order. The answer and
  explanation remain behind the reveal control.
- Written flashcards now identify the model response and display available
  self-assessment criteria.
- In the due-only queue, rating a card Again returned the learner to the first
  card. The scheduler now advances to the next card while retaining the
  current card for review. When a card is scheduled for later, navigation
  retains the next card after the rated card leaves the queue.
- Practice exam filtering previously compared question chapter IDs against
  a list of legacy resource IDs. This omitted reviewed chapters and many
  subjects with no legacy resource links. The explicit reviewed-family
  allowlist in `lib/exam-question-scope.ts` follows the published preparatory
  and annual portions, with a small explicit English grammar question list.
  Annual-only and preparatory-only families are separated. Legacy duplicate
  chapters and unknown exams are excluded by default.
- The English reading question now supplies its survey data. The mathematics
  travel-survey question now states that each respondent selected exactly one
  mode, making its category addition valid.

## Verification

The question bank was checked for unique IDs, nonempty prompts, answers and
explanations, unique MCQ options with exactly one matching answer, and written
response criteria. Tests also exercise due-queue navigation and representative
exam inclusions and exclusions. Run
`node --experimental-strip-types --test tests/flashcards-practice.test.mjs tests/exam-question-scope.test.mjs`
and `npx tsc --noEmit --incremental false`.

These checks establish structural consistency and representative scope rules.
They do not establish independent factual correctness of every answer or full
coverage of every syllabus topic. The allowlist requires maintenance when
portions or chapter IDs change. Browser verification is tracked separately.
