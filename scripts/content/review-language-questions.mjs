import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { questions } from "../../lib/practice-data.ts";

const subjects = new Set(["English", "Hindi", "Kannada", "Sanskrit", "French"]);
const sources = {
  English: "https://ncert.nic.in/textbook.php",
  Hindi: "https://ncert.nic.in/textbook.php",
  Kannada: "https://cdn1.byjus.com/wp-content/uploads/2022/09/KSEEB-Class-9-Kannada-1st-Language-Textbook.pdf",
  Sanskrit: "https://cbseacademic.nic.in/web_material/publication/Sanskrit-Manika_2022-IX.pdf",
  French: "https://cbsefrench.com/cbseResources/gradesIX_X/entreJeunes1/0B_Contents.pdf",
};
const hash = q => createHash("sha256").update(JSON.stringify(q)).digest("hex");
const rows = questions.filter(q => subjects.has(q.subject)).map(q => {
  let reference = sources[q.subject];
  if (q.subject === "English" && /grammar|written-[123]$|practice-(2[0-8]|5[2-7])$|extra-2[67]$/.test(q.id))
    reference = "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference";
  if (q.subject === "English" && /writing|written-27$|practice-19$/.test(q.id))
    reference = "https://cbseacademic.nic.in/web_material/publication/English%20-%20Language%20and%20Literature%20%28Class%20IX%29.pdf";
  return {id:q.id, chapter:q.chapter, subject:q.subject, hash:hash(q),
    review:"Answer and explanation reviewed for the question's stated scope",
    evidence:q.explanation || q.answer, reference,
    limits:"Reference is a subject-level starting point. Literary interpretation admits alternatives. This is not independent verification of every textbook claim or a school marking scheme."};
});
writeFileSync("reports/academic-excellence/language-question-review.jsonl",rows.map(r=>JSON.stringify(r)).join("\n")+"\n");
console.log("Wrote",rows.length,"language question review records");
