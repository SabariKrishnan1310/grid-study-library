import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || "/usr/bin/chromium",args:["--no-sandbox"]});
const base=process.env.GRID_TEST_URL || "http://127.0.0.1:18769/grid-study-library";
const slugs=["everest","raman","guest","sorrow","new-areas","hands","raidas","rahim","agnipath","song","memory","library","gillu","unakoti"];
try {
  for (const width of [390,1440]) {
    const page=await browser.newPage({viewport:{width,height:900}});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("response",r=>{if(r.status()>=400) errors.push(r.status()+" "+r.url());});
    for (const slug of slugs) for (const tier of ["academic","revision","recall"]) {
      const response=await page.goto(base+"/chapter/grade-9-hindi-"+slug+"-reviewed-grid-"+tier+"/");
      assert.equal(response.status(),200);
      await page.locator(".chapter-content h2").first().waitFor();
      const img=page.locator('img[src*="grid-hindi-"]');
      await img.evaluate(el=>el.decode());
      assert.ok(await img.evaluate(el=>el.naturalWidth>0));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      if(width===390 && slug==="raidas" && tier==="academic") await page.screenshot({path:"/tmp/grid-hindi-reader.png"});
    }
    assert.deepEqual(errors,[]);
    await page.close();
    console.log("Hindi editions passed",width);
  }
} finally {await browser.close();}
