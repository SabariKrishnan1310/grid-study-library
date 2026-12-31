import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || "/usr/bin/chromium",args:["--no-sandbox"]});
const base=process.env.GRID_TEST_URL || "http://127.0.0.1:18769/grid-study-library";
const slugs=["sound-of-music","truly-beautiful-mind","my-childhood","reach-for-the-top","wind","rain-on-the-roof","legend-northland","on-killing-a-tree","adventures-of-toto","happy-prince","last-leaf","beggar"];
try {
 for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400) errors.push(r.status()+" "+r.url());});
  for(const slug of slugs) for(const tier of ["academic","revision","recall"]){
   const response=await page.goto(base+"/chapter/grade-9-english-"+slug+"-reviewed-grid-"+tier+"/");
   assert.equal(response.status(),200);
   await page.locator(".chapter-content h2").first().waitFor();
   await page.locator('img[src*="grid-english-"]').evaluate(el=>el.decode());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  await page.goto(base+"/poetry/");
  await page.getByRole("button",{name:"Rain on the Roof"}).click();
  await page.getByRole("button",{name:"The sound draws the speaker back to memories of his mother."}).click();
  assert.ok(await page.locator(".poetry-explanation").first().innerText().then(s=>s.includes("Association")));
  assert.deepEqual(errors,[]);
  await page.close(); console.log("English editions and poetry passed",width);
 }
} finally {await browser.close();}
