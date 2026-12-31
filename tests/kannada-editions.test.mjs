import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {kannadaQuestions} from "../lib/kannada-questions.ts";
const lessons=JSON.parse(readFileSync("scripts/content/kannada-lessons.json","utf8"));
test("Kannada editions retain source text and practice",()=>{
 assert.equal(lessons.length,14);
 for(const [slug] of lessons){
  const id="grade-9-kannada-"+slug+"-reviewed";
  for(const tier of ["academic","revision","recall"]){
   const source=readFileSync("content/editions/"+id+"/"+tier+".md","utf8").trim();
   assert.ok(readFileSync("content/chapters/"+id+"-grid-"+tier+".md","utf8").includes(source));
  }
  assert.equal(kannadaQuestions.filter(q=>q.chapter===id+"-grid-academic").length,2);
 }
});
