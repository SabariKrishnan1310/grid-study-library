import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {mathsQuestions} from "../lib/maths-questions.ts";
const lessons=JSON.parse(readFileSync("scripts/content/maths-lessons.json","utf8"));
test("maths editions and question bank cover each syllabus chapter",()=>{
 assert.equal(lessons.length,13);
 for(const [slug] of lessons) {
  const id="grade-9-maths-"+slug+"-reviewed";
  for(const tier of ["academic","revision","recall"]){
   const source=readFileSync("content/editions/"+id+"/"+tier+".md","utf8").trim();
   const published=readFileSync("content/chapters/"+id+"-grid-"+tier+".md","utf8");
   assert.ok(published.includes(source));
   const plot = ["number-systems","polynomials","triangles","quadrilaterals","surface-area-volume"].includes(slug)
    ? "media/maths-old-reviewed/"+slug+".svg"
    : ["coordinates","sequences","data","two-variables"].includes(slug)
    ? "media/maths-reviewed/"+slug+".svg" : "grid-maths-"+slug+".svg";
   assert.ok(source.includes(plot));
  }
  assert.equal(mathsQuestions.filter(q=>q.chapter===id+"-grid-academic").length,slug==="probability"?4:2);
 }
});
