import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, existsSync} from "node:fs";
import {scienceQuestions} from "../lib/science-questions.ts";
const sourcedBiology = {cell:"plant-cell.svg", tissues:"animal-tissues.jpg", reproduction:"flower-anatomy.png"};
const sourcedChemistry = {"atoms-molecules":"water.png", atom:"bohr-hydrogen.jpg", mixtures:"distillation.png"};
const sourcedPhysics = {motion:"velocity-graph.png", force:"free-body.png", "work-energy":"lever.png", sound:"sound-wave.png"};
const lessons=JSON.parse(readFileSync("scripts/content/science-lessons.json","utf8"));
test("science editions match reviewed sources and each has practice",()=>{
 assert.equal(lessons.length,11);
 for(const [slug,,subject] of lessons) {
  const id="grade-9-"+subject.toLowerCase()+"-"+slug;
  for(const tier of ["academic","revision","recall"]){
   const source=readFileSync("content/editions/"+id+"-reviewed/"+tier+".md","utf8").trim();
   const published=readFileSync("content/chapters/"+id+"-reviewed-grid-"+tier+".md","utf8");
   assert.ok(published.includes(source),id);
   if (slug === "classification") {
    assert.ok(source.includes("Plant-group comparison"));
    continue;
   }
   const image = sourcedBiology[slug]
    ? "media/biology/" + sourcedBiology[slug]
    : sourcedChemistry[slug]
     ? "media/chemistry/" + sourcedChemistry[slug]
     : sourcedPhysics[slug] ? "media/physics/" + sourcedPhysics[slug] : "media/grid-science-" + slug + ".svg";
   assert.ok(source.includes(image), id + " " + tier);
   assert.ok(existsSync("public/" + image), image);
   if (sourcedBiology[slug] || sourcedChemistry[slug] || sourcedPhysics[slug]) {
    assert.ok(source.includes("commons.wikimedia.org/wiki/File:"), id + " attribution");
   }
  }
  assert.equal(scienceQuestions.filter(q=>q.chapter===id+"-reviewed-grid-academic").length,2);
 }
});
