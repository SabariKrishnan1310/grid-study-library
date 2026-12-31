import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { scienceReading, scienceMarkdown } from "../scripts/science-diagrams.mjs";
const rows=JSON.parse(fs.readFileSync("content/science-diagrams.json","utf8"));
test("sourced science images match their credited originals",()=>{
  for(const d of rows) {
    assert.equal(createHash("sha256").update(fs.readFileSync("public/media/"+d.file)).digest("hex"),d.sha256,d.id);
    assert.ok(d.source.startsWith("https://") && d.licenseUrl.startsWith("https://"));
  }
});
test("science reader and export use credited diagrams and remove generated art",()=>{
  const c={subject:"Biology",title:"The Fundamental Unit of Life"};
  const html=scienceReading('<p><img src="/media/grid-science-cell.svg"/></p><p>Cell theory</p>',c,"/grid-study-library");
  assert.match(html,/source-animal-cell.png/);
  assert.match(html,/creativecommons.org/);
  assert.doesNotMatch(html,/grid-science-cell/);
  assert.match(scienceMarkdown("![old](__GRID_BASE__/media/grid-science-cell.svg)",c),/source-plant-cell/);
  const archive={...c,archive:"original.html"};
  assert.equal(scienceReading("original",archive),"original");
});
