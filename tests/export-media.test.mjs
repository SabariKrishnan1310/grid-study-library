import test from "node:test";
import assert from "node:assert/strict";
import { embedMedia } from "../scripts/embed-media.mjs";

test("exports embed nested sourced diagrams and reject traversal", () => {
  const html=embedMedia('<img src="/grid-study-library/media/biology/animal-tissues.jpg"><img src="/media/biology/plant-cell.svg"><img src="/media/../package.json">');
  assert.match(html,/src="data:image\/jpeg;base64,/);
  assert.match(html,/src="data:image\/svg\+xml;base64,/);
  assert.match(html,/src="\/media\/\.\.\/package.json"/);
});
