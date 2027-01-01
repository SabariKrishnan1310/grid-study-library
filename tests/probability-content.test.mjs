import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { mathsQuestions } from "../lib/maths-questions.ts";

test("probability examples distinguish weighted paths from equally likely outcomes", () => {
  const paths = [2/3 * 2/3, 2/3 * 1/3, 1/3 * 2/3, 1/3 * 1/3];
  assert.ok(Math.abs(paths.reduce((a,b)=>a+b,0)-1)<1e-12);
  assert.ok(Math.abs(paths[1]+paths[2]-4/9)<1e-12);
  assert.equal(18/60,0.3);
  assert.equal(0.3*400,120);
  const q=mathsQuestions.find(q=>q.id==="grid-maths-probability-written");
  assert.match(q.answer,/4\/9/);
  assert.equal(q.criteria.length,3);
});
test("probability editions retain source and scope", () => {
  for(const tier of ["academic","revision","recall"]) {
    const source=fs.readFileSync("content/editions/grade-9-maths-probability-reviewed/"+tier+".md","utf8").trim();
    const page=fs.readFileSync("content/chapters/grade-9-maths-probability-reviewed-grid-"+tier+".md","utf8");
    assert.ok(page.includes(source));
    assert.match(page,/iemh107\.pdf/);
  }
});
test("two-bag tree lists every ordered pair once and highlights the sum-nine paths", () => {
  const svg=fs.readFileSync("public/media/grid-maths-two-bag-tree.svg","utf8");
  const pairs=[...svg.matchAll(/\((\d), (\d)\)  1\/12/g)].map(m=>[Number(m[1]),Number(m[2])]);
  assert.equal(pairs.length,12);
  assert.equal(new Set(pairs.map(p=>p.join(","))).size,12);
  assert.deepEqual(pairs.filter(([a,b])=>a+b===9),[[3,6],[5,4],[7,2]]);
});

test("die simulator counts every face and bounds each batch", async () => {
  const {rollDie}=await import("../lib/probability-simulation.ts");
  const initial=[0,0,0,0,0,0];
  let index=0;
  assert.deepEqual(rollDie(initial,6,()=>((index++)+.5)/6),[1,1,1,1,1,1]);
  assert.deepEqual(initial,[0,0,0,0,0,0]);
  assert.deepEqual(rollDie(initial,500,()=>0),[100,0,0,0,0,0]);
  assert.throws(()=>rollDie(initial,1,()=>1));
});
