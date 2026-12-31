import {chromium} from "playwright-core";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const rows=JSON.parse(readFileSync("scripts/content/science-lessons.json","utf8"));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || "/usr/bin/chromium",args:["--no-sandbox"]});
const base=process.env.GRID_TEST_URL || "http://127.0.0.1:18769/grid-study-library";
try {
 for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:900}}), errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url());});
  for(const [slug,,subject] of rows) for(const tier of ["academic","revision","recall"]){
   const r=await page.goto(base+"/chapter/grade-9-"+subject.toLowerCase()+"-"+slug+"-reviewed-grid-"+tier+"/");
   assert.equal(r.status(),200);
   await page.locator('img[src*="grid-science-"]').evaluate(el=>el.decode());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width===390&&slug==="motion"&&tier==="academic") await page.screenshot({path:"/tmp/grid-science-reader.png"});
  }
  assert.deepEqual(errors,[]);await page.close();console.log("Science editions passed",width);
 }
} finally {await browser.close();}
