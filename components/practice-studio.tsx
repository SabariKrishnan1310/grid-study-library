"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "./grid-link";
import { questions, type PracticeQuestion } from "../lib/practice-data";
import "./practice.css";
import {
  samplePapers,
  paperQuestions,
  questionMarks,
  paperMarks,
} from "../lib/sample-papers";
import { examSchedules } from "../lib/exam-portions";
import { paperDocument } from "../lib/paper-export";
import { saveFile } from "./actions";
import { nextFlashcardIndex } from "../lib/flashcard-scheduling";
import { inExamQuestionScope } from "../lib/exam-question-scope";
type Attempt = { id: string; correct: boolean; at: number };
type Review = { due: number; interval: number };
const DAY = 86400000;
const normal = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, "");
export function PracticeStudio({
  mode,
  examinationHall = false,
}: {
  mode: "practice" | "papers" | "flashcards" | "grammar";
  examinationHall?: boolean;
}) {
  const [preset, setPreset] = useState("custom");
  const [exam, setExam] = useState("All");
  const [questionType, setQuestionType] = useState("All");
  const [assessed, setAssessed] = useState(false);
  const [selfMarks, setSelfMarks] = useState<Record<string, number[]>>({});
  const [markedWritten, setMarkedWritten] = useState<string[]>([]);
  const [printAnswers, setPrintAnswers] = useState(false);
  const [mistakeIds, setMistakeIds] = useState<string[] | null>(null);
  const selectedPaper = samplePapers.find((p) => p.id === preset);
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");
  const [paperCount, setPaperCount] = useState(10);
  const [minutes, setMinutes] = useState(20);
  const [marked, setMarked] = useState<string[]>([]);
  const paperSnapshot = useRef<{
    list: PracticeQuestion[];
    answers: Record<string, string>;
  }>({ list: [], answers: {} });
  const [subject, setSubject] = useState("All"),
    [index, setIndex] = useState(0),
    [answer, setAnswer] = useState(""),
    [submitted, setSubmitted] = useState(false),
    [attempts, setAttempts] = useState<Attempt[]>([]),
    [reviews, setReviews] = useState<Record<string, Review>>({}),
    [flipped, setFlipped] = useState(false),
    [ready, setReady] = useState(false),
    [due, setDue] = useState(false),
    [started, setStarted] = useState(false),
    [finished, setFinished] = useState(false),
    [answers, setAnswers] = useState<Record<string, string>>({}),
    [deadline, setDeadline] = useState(0),
    [now, setNow] = useState(0),
    [shuffle, setShuffle] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("grid-practice-v1") || "{}");
      if (Array.isArray(raw.attempts))
        setAttempts(
          raw.attempts
            .filter(
              (a: Attempt) =>
                a &&
                typeof a.id === "string" &&
                typeof a.correct === "boolean" &&
                Number.isFinite(a.at),
            )
            .slice(-2000),
        );
      if (
        raw.reviews &&
        typeof raw.reviews === "object" &&
        !Array.isArray(raw.reviews)
      )
        setReviews(
          Object.fromEntries(
            Object.entries(raw.reviews).filter(
              ([, v]) =>
                !!v &&
                Number.isFinite((v as Review).due) &&
                Number.isFinite((v as Review).interval),
            ),
          ) as Record<string, Review>,
        );
    } catch {}
    if (mode === "papers") {
      try {
        const p = JSON.parse(
          localStorage.getItem("grid-active-paper-v1") || "null",
        );
        if (
          p &&
          Array.isArray(p.ids) &&
          p.ids.length &&
          Number.isFinite(p.deadline)
        ) {
          const ids: string[] = [
            ...new Set<string>(
              p.ids.filter(
                (id: unknown) =>
                  typeof id === "string" && questions.some((q) => q.id === id),
              ),
            ),
          ];
          if (ids.length) {
            setShuffle(ids);
            setPreset(
              samplePapers.some((paper) => paper.id === p.preset)
                ? p.preset
                : "custom",
            );
            setPaperCount(ids.length);
            setSubject("All");
            setTopic("All");
            setDifficulty("All");
            setAnswers(
              Object.fromEntries(
                Object.entries(p.answers || {}).filter(
                  ([id, v]) =>
                    ids.includes(id) &&
                    typeof v === "string" &&
                    v.length <= 1000,
                ),
              ) as Record<string, string>,
            );
            setMarked(
              Array.isArray(p.marked)
                ? p.marked.filter((id: string) => ids.includes(id))
                : [],
            );
            setIndex(
              Number.isInteger(p.index)
                ? Math.max(0, Math.min(ids.length - 1, p.index))
                : 0,
            );
            setDeadline(p.deadline);
            setNow(Date.now());
            setStarted(true);
          }
        }
      } catch {}
    }
    setReady(true);
  }, [mode]);
  useEffect(() => {
    if (!ready || mode !== "papers") return;
    try {
      if (started && !finished)
        localStorage.setItem(
          "grid-active-paper-v1",
          JSON.stringify({
            ids: paperSnapshot.current.list.map((q) => q.id),
            preset,
            answers,
            deadline,
            index,
            marked,
          }),
        );
      else localStorage.removeItem("grid-active-paper-v1");
    } catch {}
  }, [
    ready,
    mode,
    started,
    finished,
    answers,
    deadline,
    index,
    marked,
    preset,
  ]);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          "grid-practice-v1",
          JSON.stringify({ attempts, reviews }),
        );
      } catch {}
  }, [ready, attempts, reviews]);
  useEffect(() => {
    if (!started || finished || !deadline) return;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline) {
        const snapshot = paperSnapshot.current;
        setAttempts((a) =>
          [
            ...a,
            ...snapshot.list
              .filter((q) => q.type !== "Written response")
              .map((q) => ({
                id: q.id,
                correct:
                  normal(snapshot.answers[q.id] || "") === normal(q.answer),
                at: t,
              })),
          ].slice(-2000),
        );
        setFinished(true);
      }
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [started, finished, deadline]);
  const base = questions.filter(
    (q) =>
      (mode !== "grammar" || q.grammar) &&
      (mode !== "papers" || !!selectedPaper || q.type !== "Written response") &&
      (!["practice", "flashcards"].includes(mode) ||
        exam === "All" ||
        inExamQuestionScope(q, exam)),
  );
  const subjects = [...new Set(base.map((q) => q.subject))].sort();
  const topics = [
    ...new Set(
      base
        .filter((q) => subject === "All" || q.subject === subject)
        .map((q) => q.topic),
    ),
  ].sort();
  let list = base.filter(
    (q) =>
      (subject === "All" || q.subject === subject) &&
      (difficulty === "All" || q.difficulty === difficulty) &&
      (topic === "All" || q.topic === topic) &&
      (questionType === "All" || q.type === questionType) &&
      (!mistakeIds || mistakeIds.includes(q.id)) &&
      (!due || !reviews[q.id] || reviews[q.id].due <= Date.now()),
  );
  if (mode === "papers" && started && shuffle.length)
    list = list.filter((q) => shuffle.includes(q.id));
  if (shuffle.length)
    list = [...list].sort(
      (a, b) => shuffle.indexOf(a.id) - shuffle.indexOf(b.id),
    );
  if (mode === "papers" && selectedPaper && !started)
    list = paperQuestions(selectedPaper);
  if (mode === "papers" && !selectedPaper && !started)
    list = list.slice(0, paperCount);
  paperSnapshot.current = { list, answers };
  const q = list[index];
  const reset = () => {
    setAssessed(false);
    setSelfMarks({});
    setMarkedWritten([]);
    setIndex(0);
    setAnswer("");
    setSubmitted(false);
    setFlipped(false);
    setStarted(false);
    setFinished(false);
    setAnswers({});
    setMarked([]);
    setShuffle([]);
  };
  const move = (n: number) => {
    setAssessed(false);
    setIndex(Math.max(0, Math.min(list.length - 1, n)));
    setAnswer("");
    setSubmitted(false);
    setFlipped(false);
  };
  const record = (item: PracticeQuestion, value: string) =>
    setAttempts((a) =>
      [
        ...a,
        {
          id: item.id,
          correct: normal(value) === normal(item.answer),
          at: Date.now(),
        },
      ].slice(-2000),
    );
  const rate = (days: number) => {
    if (!q) return;
    setReviews((r) => ({
      ...r,
      [q.id]: { due: Date.now() + days * DAY, interval: days },
    }));
    setFlipped(false);
    setIndex((i) => nextFlashcardIndex(i, list.length, due, days));
  };
  const finish = () => {
    if (finished) return;
    list
      .filter((item) => item.type !== "Written response")
      .forEach((item) => record(item, answers[item.id] || ""));
    setFinished(true);
  };
  const title = {
    practice: "Question Bank",
    papers: "Sample Papers",
    flashcards: "Flashcards",
    grammar: "Grammar Studio",
  }[mode];
  const score = list.reduce(
    (total, item) =>
      total +
      (item.type === "Written response"
        ? selfMarks[item.id]?.length || 0
        : Number(normal(answers[item.id] || "") === normal(item.answer))),
    0,
  );
  const totalMarks = list.reduce(
    (total, item) => total + questionMarks(item),
    0,
  );
  return (
    <main className="practice-page page">
      <div className="page-title">
        <span className="eyebrow">GRID · Practice</span>
        <h1>{examinationHall ? "Examination Hall" : title}</h1>
        <p>
          {
            {
              practice:
                "Practise original questions and review the reasoning behind each answer.",
              papers:
                "Build a timed practice paper from the available question bank.",
              flashcards: "Flip, recall and schedule your next review.",
              grammar:
                "Practise grammar rules through multiple-choice and short responses.",
            }[mode]
          }
        </p>
      </div>
      <nav className="practice-nav" aria-label="Practice tools">
        {[
          ["practice", "Question Bank"],
          ["papers", "Sample Papers"],
          ["examination", "Examination Hall"],
          ["flashcards", "Flashcards"],
          ["grammar", "Grammar Studio"],
        ].map(([p, n]) => (
          <Link
            key={p}
            aria-current={
              (examinationHall ? p === "examination" : mode === p)
                ? "page"
                : undefined
            }
            href={"/" + p + "/"}
          >
            {n}
          </Link>
        ))}
      </nav>
      <div className="practice-panel">
        {mode === "papers" && !started && (
          <div className="practice-controls">
            <label>
              Paper selection{" "}
              <select
                value={preset}
                onChange={(e) => {
                  setPreset(e.target.value);
                  const paper = samplePapers.find(
                    (p) => p.id === e.target.value,
                  );
                  setSubject("All");
                  setTopic("All");
                  setDifficulty("All");
                  if (paper) setMinutes(paper.minutes);
                  reset();
                }}
              >
                <option value="custom">Build a custom paper</option>
                {samplePapers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
        <div className="practice-controls">
          {(mode === "practice" || mode === "flashcards") && (
            <label>
              Examination
              <select
                aria-label="Examination"
                value={exam}
                onChange={(e) => {
                  setExam(e.target.value);
                  setSubject("All");
                  setTopic("All");
                  setDifficulty("All");
                  setQuestionType("All");
                  reset();
                }}
              >
                <option value="All">All resources</option>
                {examSchedules.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {(mode === "practice" || mode === "grammar") && (
            <label>
              Question type
              <select
                aria-label="Question type"
                value={questionType}
                onChange={(e) => {
                  setQuestionType(e.target.value);
                  reset();
                }}
              >
                {["All", "MCQ", "Fill in the blank", "Written response"].map(
                  (type) => (
                    <option key={type}>{type}</option>
                  ),
                )}
              </select>
            </label>
          )}
          {(mode === "practice" || mode === "grammar") && (
            <button
              aria-pressed={mistakeIds !== null}
              onClick={() => {
                if (mistakeIds) setMistakeIds(null);
                else {
                  const latest = new Map<string, boolean>();
                  for (const attempt of attempts)
                    latest.set(attempt.id, attempt.correct);
                  setMistakeIds(
                    [...latest]
                      .filter(([, correct]) => !correct)
                      .map(([id]) => id),
                  );
                }
                reset();
              }}
            >
              Review mistakes
            </button>
          )}
          <label>
            Subject{" "}
            <select
              aria-label="Subject"
              value={subject}
              disabled={
                (started && !finished) || (mode === "papers" && !!selectedPaper)
              }
              onChange={(e) => {
                setSubject(e.target.value);
                setTopic("All");
                reset();
              }}
            >
              {["All", ...subjects].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Topic{" "}
            <select
              aria-label="Topic"
              value={topic}
              disabled={
                (started && !finished) || (mode === "papers" && !!selectedPaper)
              }
              onChange={(e) => {
                setTopic(e.target.value);
                reset();
              }}
            >
              {["All", ...topics].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Difficulty{" "}
            <select
              aria-label="Difficulty"
              value={difficulty}
              disabled={
                (started && !finished) || (mode === "papers" && !!selectedPaper)
              }
              onChange={(e) => {
                setDifficulty(e.target.value);
                reset();
              }}
            >
              {["All", "Foundation", "Standard", "Challenge"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          {mode === "papers" && !started && !selectedPaper && (
            <>
              <label>
                Questions{" "}
                <input
                  type="number"
                  min="1"
                  max={Math.max(
                    1,
                    base.filter(
                      (q) => subject === "All" || q.subject === subject,
                    ).length,
                  )}
                  value={paperCount}
                  onChange={(e) =>
                    setPaperCount(
                      Math.max(1, Math.min(100, Number(e.target.value) || 1)),
                    )
                  }
                />
              </label>
              <label>
                Minutes{" "}
                <input
                  type="number"
                  min="1"
                  max="180"
                  value={minutes}
                  onChange={(e) =>
                    setMinutes(
                      Math.max(1, Math.min(180, Number(e.target.value) || 1)),
                    )
                  }
                />
              </label>
            </>
          )}
          {mode === "flashcards" && (
            <label>
              <input
                type="checkbox"
                checked={due}
                onChange={(e) => {
                  setDue(e.target.checked);
                  reset();
                }}
              />{" "}
              Due for review
            </label>
          )}
          {mode !== "papers" && (
            <button
              onClick={() => {
                setShuffle(
                  [...list].sort(() => Math.random() - 0.5).map((q) => q.id),
                );
                setAssessed(false);
                setIndex(0);
                setSubmitted(false);
                setAnswer("");
                setFlipped(false);
              }}
            >
              Shuffle
            </button>
          )}
        </div>
        {mode === "papers" && !started && (
          <div className="practice-intro">
            <h2>{selectedPaper?.title || "Timed practice paper"}</h2>
            {selectedPaper && (
              <>
                <p>{selectedPaper.instructions}</p>
                <ul>
                  {selectedPaper.sections.map((section) => (
                    <li key={section.title}>
                      {section.title} ·{" "}
                      {list
                        .filter((item) => section.questionIds.includes(item.id))
                        .reduce(
                          (sum, item) => sum + questionMarks(item),
                          0,
                        )}{" "}
                      marks
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p>
              {list.length} questions · {minutes} minutes ·{" "}
              {selectedPaper ? paperMarks(selectedPaper) : totalMarks} marks
            </p>
            <button
              className="primary"
              disabled={!list.length}
              onClick={() => {
                setShuffle(
                  (selectedPaper
                    ? list
                    : [...list].sort(() => Math.random() - 0.5)
                  ).map((q) => q.id),
                );
                const t = Date.now();
                setNow(t);
                setDeadline(t + minutes * 60000);
                setStarted(true);
              }}
            >
              Start paper
            </button>
            {selectedPaper && (
              <div className="practice-controls">
                <label>
                  <input
                    type="checkbox"
                    checked={printAnswers}
                    onChange={(event) => setPrintAnswers(event.target.checked)}
                  />
                  Include answer key
                </label>
                <button onClick={() => window.print()}>
                  Print paper / Save PDF
                </button>
                {(["html", "md"] as const).map((format) => (
                  <button
                    key={format}
                    onClick={() => {
                      const body = paperDocument(
                        selectedPaper,
                        printAnswers,
                        format,
                      );
                      saveFile(
                        new Blob([body], {
                          type:
                            format === "html" ? "text/html" : "text/markdown",
                        }),
                        selectedPaper.id + "." + format,
                      );
                    }}
                  >
                    Download {format === "md" ? "Markdown" : "HTML"}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        {mode === "papers" && finished ? (
          <div className="practice-intro">
            <h2>
              Result · {score}/{totalMarks} marks
            </h2>
            {list.map((item) => (
              <section className="practice-feedback" key={item.id}>
                <strong>{item.prompt}</strong>
                <p>Your answer — {answers[item.id] || "Unanswered"}</p>
                <p>Answer — {item.answer}</p>
                <p>{item.explanation}</p>
                {item.type === "Written response" && (
                  <div>
                    <strong>Self-marking · {questionMarks(item)} marks</strong>
                    {item.criteria?.map((criterion, index) => (
                      <label className="written-criterion" key={criterion}>
                        <input
                          type="checkbox"
                          disabled={
                            !answers[item.id]?.trim() ||
                            markedWritten.includes(item.id)
                          }
                          checked={(selfMarks[item.id] || []).includes(index)}
                          onChange={(event) =>
                            setSelfMarks((marks) => ({
                              ...marks,
                              [item.id]: event.target.checked
                                ? [...(marks[item.id] || []), index]
                                : (marks[item.id] || []).filter(
                                    (n) => n !== index,
                                  ),
                            }))
                          }
                        />
                        {criterion}
                      </label>
                    ))}
                    <button
                      disabled={markedWritten.includes(item.id)}
                      onClick={() => {
                        setAttempts((attempts) =>
                          [
                            ...attempts,
                            {
                              id: item.id,
                              correct:
                                (selfMarks[item.id]?.length || 0) ===
                                questionMarks(item),
                              at: Date.now(),
                            },
                          ].slice(-2000),
                        );
                        setMarkedWritten((ids) => [...ids, item.id]);
                      }}
                    >
                      {markedWritten.includes(item.id)
                        ? "Assessment saved"
                        : "Save self-assessment"}
                    </button>
                  </div>
                )}
              </section>
            ))}
            <button onClick={reset}>New paper</button>
          </div>
        ) : (mode !== "papers" || started) && q ? (
          <section className="practice-question">
            <div className="practice-meta">
              <span>
                {q.subject} · {q.topic}
              </span>
              <span>
                {index + 1} / {list.length}
              </span>
            </div>
            <progress value={index + 1} max={list.length} />
            {mode === "papers" && (
              <p role="timer">
                Time remaining {Math.floor(Math.max(0, deadline - now) / 60000)}
                :
                {String(
                  Math.floor(Math.max(0, deadline - now) / 1000) % 60,
                ).padStart(2, "0")}
              </p>
            )}
            {mode === "papers" && selectedPaper && (
              <p className="eyebrow">
                {
                  selectedPaper.sections.find((s) =>
                    s.questionIds.includes(q.id),
                  )?.title
                }
              </p>
            )}
            <h2>{q.prompt}</h2>
            {mode === "flashcards" ? (
              <>
                {q.type === "MCQ" && (
                  <ol className="flashcard-options" aria-label="Answer choices">
                    {q.options.map((option, i) => (
                      <li key={i}>{option}</li>
                    ))}
                  </ol>
                )}
                {flipped ? (
                  <div className="practice-feedback">
                    <p className="eyebrow">
                      {q.type === "Written response"
                        ? "Model response"
                        : "Answer"}
                    </p>
                    <strong>{q.answer}</strong>
                    <p>{q.explanation}</p>
                    {q.type === "Written response" && !!q.criteria?.length && (
                      <ul aria-label="Self-assessment criteria">
                        {q.criteria.map((criterion, i) => (
                          <li key={i}>{criterion}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <button className="primary" onClick={() => setFlipped(true)}>
                    Reveal answer
                  </button>
                )}
                {flipped && (
                  <div className="practice-controls">
                    {[
                      ["Again", 0],
                      ["Hard", 1],
                      ["Good", 3],
                      ["Easy", 7],
                    ].map(([n, d]) => (
                      <button key={n} onClick={() => rate(Number(d))}>
                        {n}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                {q.options.length ? (
                  <div className="practice-options">
                    {q.options.map((o) => (
                      <label key={o}>
                        <input
                          type="radio"
                          name={"answer-" + q.id}
                          checked={
                            (mode === "papers"
                              ? answers[q.id] || ""
                              : answer) === o
                          }
                          disabled={mode !== "papers" && submitted}
                          onChange={() =>
                            mode === "papers"
                              ? setAnswers((a) => ({ ...a, [q.id]: o }))
                              : setAnswer(o)
                          }
                        />
                        {o}
                      </label>
                    ))}
                  </div>
                ) : q.type === "Written response" ? (
                  <textarea
                    aria-label="Your written response"
                    placeholder="Write your response before revealing the model."
                    value={mode === "papers" ? answers[q.id] || "" : answer}
                    disabled={mode !== "papers" && submitted}
                    rows={5}
                    onChange={(e) =>
                      mode === "papers"
                        ? setAnswers((a) => ({ ...a, [q.id]: e.target.value }))
                        : setAnswer(e.target.value)
                    }
                  />
                ) : (
                  <input
                    aria-label="Your answer"
                    value={mode === "papers" ? answers[q.id] || "" : answer}
                    disabled={mode !== "papers" && submitted}
                    onChange={(e) =>
                      mode === "papers"
                        ? setAnswers((a) => ({ ...a, [q.id]: e.target.value }))
                        : setAnswer(e.target.value)
                    }
                  />
                )}
                {mode !== "papers" &&
                  (submitted && q.type === "Written response" ? (
                    <div className="practice-feedback">
                      <strong>Model response</strong>
                      <p>{q.answer}</p>
                      <strong>Self-check criteria</strong>
                      <ul>
                        {q.criteria?.map((criterion) => (
                          <li key={criterion}>{criterion}</li>
                        ))}
                      </ul>
                      <p>
                        Compare your response with the criteria, then record
                        your own assessment.
                      </p>
                      <div className="practice-controls">
                        {[
                          ["Needs review", false],
                          ["Met the criteria", true],
                        ].map(([label, correct]) => (
                          <button
                            key={String(label)}
                            disabled={assessed}
                            onClick={() => {
                              setAttempts((a) =>
                                [
                                  ...a,
                                  {
                                    id: q.id,
                                    correct: Boolean(correct),
                                    at: Date.now(),
                                  },
                                ].slice(-2000),
                              );
                              setAssessed(true);
                            }}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                      {assessed && (
                        <p role="status">
                          Self-assessment saved on this device.
                        </p>
                      )}
                    </div>
                  ) : submitted ? (
                    <div role="status" className="practice-feedback">
                      <strong>
                        {normal(answer) === normal(q.answer)
                          ? "Correct"
                          : "Review this answer"}
                      </strong>
                      <p>
                        {q.answer} · {q.explanation}
                      </p>
                    </div>
                  ) : (
                    <button
                      className="primary"
                      disabled={!answer.trim()}
                      onClick={() => {
                        if (q.type !== "Written response") record(q, answer);
                        setSubmitted(true);
                      }}
                    >
                      {q.type === "Written response"
                        ? "Reveal model response"
                        : "Check answer"}
                    </button>
                  ))}
              </>
            )}
            {mode === "papers" && (
              <div className="paper-palette" aria-label="Question navigation">
                {list.map((item, i) => (
                  <button
                    key={item.id}
                    aria-label={
                      "Question " +
                      (i + 1) +
                      (marked.includes(item.id) ? ", marked for review" : "")
                    }
                    aria-current={i === index ? "step" : undefined}
                    data-answered={!!answers[item.id]}
                    onClick={() => move(i)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
            <div className="practice-controls">
              {mode === "papers" && (
                <button
                  aria-pressed={marked.includes(q.id)}
                  onClick={() =>
                    setMarked((m) =>
                      m.includes(q.id)
                        ? m.filter((id) => id !== q.id)
                        : [...m, q.id],
                    )
                  }
                >
                  {marked.includes(q.id)
                    ? "Marked for review"
                    : "Mark for review"}
                </button>
              )}
              <button disabled={index === 0} onClick={() => move(index - 1)}>
                Previous
              </button>
              <button
                disabled={index === list.length - 1}
                onClick={() => move(index + 1)}
              >
                Next
              </button>
              {mode === "papers" && (
                <button
                  className="primary"
                  onClick={() => {
                    if (window.confirm("Submit this paper now?")) finish();
                  }}
                >
                  Submit paper
                </button>
              )}
            </div>
            <Link href={"/chapter/" + q.chapter + "/"}>
              Read related chapter ↗
            </Link>
          </section>
        ) : mode !== "papers" ? (
          <p>No matching cards. Change the subject or review filter.</p>
        ) : null}
      </div>
      <p className="practice-note">
        Original GRID practice material · {base.length} questions available.
        Progress is saved on this device.
      </p>
      {ready &&
        mode === "papers" &&
        selectedPaper &&
        !started &&
        createPortal(
          <div className="paper-print">
            <p>GRID · Practice paper</p>
            <h1>{selectedPaper.title}</h1>
            <p>
              {selectedPaper.minutes} minutes · {paperMarks(selectedPaper)}{" "}
              marks
            </p>
            <p>{selectedPaper.instructions}</p>
            {selectedPaper.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.questionIds.map((id) => {
                  const item = questions.find(
                    (question) => question.id === id,
                  )!;
                  return (
                    <div className="paper-print-question" key={id}>
                      <p>
                        <strong>{item.prompt}</strong> · {questionMarks(item)}{" "}
                        {questionMarks(item) === 1 ? "mark" : "marks"}
                      </p>
                      {!!item.options.length && (
                        <ol type="A">
                          {item.options.map((option) => (
                            <li key={option}>{option}</li>
                          ))}
                        </ol>
                      )}
                      {item.type === "Written response" && (
                        <div className="paper-answer-space" />
                      )}
                    </div>
                  );
                })}
              </section>
            ))}
            {printAnswers && (
              <section className="paper-print-key">
                <h2>Answer key and self-check criteria</h2>
                {paperQuestions(selectedPaper).map((item) => (
                  <div className="paper-print-question" key={item.id}>
                    <p>
                      <strong>{item.prompt}</strong>
                    </p>
                    <p>{item.answer}</p>
                    {item.criteria && (
                      <ul>
                        {item.criteria.map((criterion) => (
                          <li key={criterion}>{criterion}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}
          </div>,
          document.body,
        )}
    </main>
  );
}
