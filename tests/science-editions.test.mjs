import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {scienceQuestions} from "../lib/science-questions.ts";
const lessons=JSON.parse(readFileSync("scripts/content/science-lessons.json","utf8"));
test("science editions match reviewed sources and each has practice",()=>{
 assert.equal(lessons.length,11);
 for(const [slug,,subject] of lessons) {
  const id="grade-9-"+subject.toLowerCase()+"-"+slug;
  for(const tier of ["academic","revision","recall"]){
   const source=readFileSync("content/editions/"+id+"-reviewed/"+tier+".md","utf8").trim();
   const published=readFileSync("content/chapters/"+id+"-reviewed-grid-"+tier+".md","utf8");
   assert.ok(published.includes(source),id);
   assert.ok(source.includes("grid-science-"+slug+".svg"));
  }
  assert.equal(scienceQuestions.filter(q=>q.chapter===id+"-reviewed-grid-academic").length,2);
 }
});
