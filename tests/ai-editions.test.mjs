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
