import {
  paperMarks,
  paperQuestions,
  questionMarks,
  type SamplePaper,
} from "./sample-papers.ts";

const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char] || char,
  );

export function paperDocument(
  paper: SamplePaper,
  answers: boolean,
  format: "html" | "md",
) {
  const items = paperQuestions(paper);
  const lines = [
    "# " + paper.title,
    paper.minutes + " minutes · " + paperMarks(paper) + " marks",
    paper.instructions,
  ];
  for (const section of paper.sections) {
    lines.push("## " + section.title);
    for (const id of section.questionIds) {
      const q = items.find((item) => item.id === id)!;
      lines.push(
        "**" +
          q.prompt +
          "** · " +
          questionMarks(q) +
          (questionMarks(q) === 1 ? " mark" : " marks"),
      );
      if (q.options.length)
        lines.push(
          q.options
            .map((option, i) => String.fromCharCode(65 + i) + ". " + option)
            .join("\n"),
        );
    }
  }
  if (answers) {
    lines.push("## Answer key and self-check criteria");
    for (const q of items) {
      lines.push("**" + q.prompt + "**", q.answer);
      if (q.criteria) lines.push(q.criteria.map((c) => "- " + c).join("\n"));
    }
  }
  if (format === "md") return lines.join("\n\n") + "\n";
  const body = lines
    .map((line) => {
      if (line.startsWith("## "))
        return "<h2>" + escape(line.slice(3)) + "</h2>";
      if (line.startsWith("# "))
        return "<h1>" + escape(line.slice(2)) + "</h1>";
      if (line.startsWith("**") && line.includes("**", 2)) {
        const end = line.indexOf("**", 2);
        return (
          "<p><strong>" +
          escape(line.slice(2, end)) +
          "</strong>" +
          escape(line.slice(end + 2)) +
          "</p>"
        );
      }
      return "<p>" + escape(line).replace(/\n/g, "<br>") + "</p>";
    })
    .join("\n");
  return (
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' +
    escape(paper.title) +
    "</title><style>@page{size:A4;margin:15mm}body{max-width:180mm;margin:20px auto;color:#171614;font:11pt/1.5 Arial,sans-serif}h1,h2{font-family:Georgia,serif;border-bottom:1px solid #777;break-after:avoid}p{break-inside:avoid}</style></head><body>" +
    body +
    "</body></html>"
  );
}
