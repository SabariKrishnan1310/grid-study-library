import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {aiQuestions} from "../lib/ai-questions.ts";
const lessons=JSON.parse(readFileSync("scripts/content/ai-lessons.json","utf8"));
test("AI units retain source editions and assessments",()=>{
 assert.equal(lessons.length,10);
 for(const [slug] of lessons){
  const id="grade-9-ai-"+slug+"-reviewed";
  for(const tier of ["academic","revision","recall"]){
   const source=readFileSync("content/editions/"+id+"/"+tier+".md","utf8").trim();
   assert.ok(readFileSync("content/chapters/"+id+"-grid-"+tier+".md","utf8").includes(source));
  }
  assert.equal(aiQuestions.filter(q=>q.chapter===id+"-grid-academic").length,2);
 }
});

test("reviewed AI application answers match their current evidence", async () => {
 const {createHash}=await import("node:crypto");
 const hash=value=>createHash("sha256").update(value).digest("hex");
 const review=JSON.parse(readFileSync("docs/qa/academic-excellence/ai-project-data-review.json","utf8"));
 for(const [file,expected] of Object.entries(review.edition_sha256))
   assert.equal(hash(readFileSync(file)),expected,file);
 for(const item of review.question_review) {
   const question=aiQuestions.find(q=>q.id===item.id);
   assert.equal(hash(JSON.stringify(question)),item.sha256,item.id);
   if(question.type==="MCQ") {
     assert.equal(question.options.filter(option=>option===question.answer).length,1);
   } else assert.ok(question.criteria.length>=3);
 }
 assert.equal(aiQuestions.find(q=>q.id==="grid-ai-project-mcq").answer,"False positive");
 assert.equal(aiQuestions.find(q=>q.id==="grid-ai-data-mcq").answer,"Students without internet access");
});
