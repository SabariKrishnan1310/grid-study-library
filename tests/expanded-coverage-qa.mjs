import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const rows = name => JSON.parse(readFileSync("scripts/content/"+name+"-lessons.json","utf8"));
const ids = [
 ...["french","sanskrit"].flatMap(lang=>rows(lang).map(([slug])=>"grade-9-"+lang+"-"+slug+"-reviewed")),
 ...rows("supplement").map(([slug])=>"grade-9-"+slug+"-reviewed"),
 ...rows("grammar").map(([slug])=>"grade-9-"+slug+"-reviewed"),
];
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || "/usr/bin/chromium",args:["--no-sandbox"]});
const base=process.env.GRID_TEST_URL || "http://127.0.0.1:18769/grid-study-library";
try {
 for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:900}}), errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400) errors.push(r.status()+" "+r.url());});
  for(const id of ids) for(const tier of ["academic","revision","recall"]){
   const response=await page.goto(base+"/chapter/"+id+"-grid-"+tier+"/");
   assert.equal(response.status(),200,id);
   assert.ok(await page.locator(".chapter-content h2").count(),id);
   const images=page.locator(".chapter-content img");
   for(let n=0;n<await images.count();n++) await images.nth(n).evaluate(el=>el.decode());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+" "+tier);
  }
  assert.deepEqual(errors,[]);
  await page.close();
  console.log("Expanded editions passed",ids.length*3,"routes at",width);
 }
} finally {await browser.close();}
