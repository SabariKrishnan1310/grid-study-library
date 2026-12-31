import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { literatureQuestions } from "../lib/literature-questions.ts";
test("literature practice has unique IDs and valid linked chapters",()=>{
  assert.equal(literatureQuestions.length,78);
  assert.equal(new Set(literatureQuestions.map(q=>q.id)).size,78);
  for(const q of literatureQuestions){
    assert.ok(existsSync("content/chapters/"+q.chapter+".md"),q.chapter);
    assert.ok(q.answer && q.explanation);
    if(q.type==="MCQ"){assert.equal(q.options.length,4);assert.ok(q.options.includes(q.answer));}
  }
});
