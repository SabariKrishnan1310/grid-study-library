import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// Node's built-in TypeScript support matches the app's pure state module.
import { parseBoard, moveCard } from "../lib/study-board.ts";
const card = (id, stage = "To study") => ({id,title:id,subject:"Science",chapterId:"",stage,due:"",notes:""});
test("board rejects invalid and duplicate stored cards", () => {
  assert.deepEqual(parseBoard([null,card("a"),card("a"),{...card("b"),stage:"invalid"}]),[card("a")]);
  assert.deepEqual(parseBoard({}),[]);
});
test("move supports stage changes and ordering", () => {
  const cards=[card("a"),card("b","Completed"),card("c","Completed")];
  assert.deepEqual(moveCard(cards,"a","Completed","c").map(c=>[c.id,c.stage]),[["b","Completed"],["a","Completed"],["c","Completed"]]);
  assert.equal(cards[0].stage,"To study");
  assert.equal(moveCard(cards,"missing","Completed"),cards);
});
