import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/chromium",args:["--no-sandbox"]});
const base=process.env.GRID_TEST_URL||"http://127.0.0.1:18769/grid-study-library";
try {
 for(const width of [390,1440]) {
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url())});
  await page.goto(base+"/board/");
  await page.getByRole("button",{name:"Add study card"}).click();
  const dialog=page.getByRole("dialog");
  await dialog.getByLabel("Card title").fill("Cell revision");
  await dialog.getByLabel("Subject",{exact:true}).fill("Biology");
  await dialog.getByLabel("Study notes").fill("Review organelles");
  await dialog.getByRole("button",{name:"Save card"}).click();
  const card=page.locator(".board-card").filter({hasText:"Cell revision"});
  await card.waitFor();
  await card.getByLabel("Move Cell revision").selectOption("In progress");
  assert.equal(await page.locator(".board-column").filter({has:page.getByRole("heading",{name:"In progress"})}).locator(".board-card").count(),1);
  if(width===1440) {
   await card.dragTo(page.locator(".board-column").filter({has:page.getByRole("heading",{name:"Completed"})}));
   await card.getByLabel("Move Cell revision").inputValue().then(v=>assert.equal(v,"Completed"));
  } else await card.getByLabel("Move Cell revision").selectOption("Completed");
  await page.reload();
  assert.equal(await card.getByLabel("Move Cell revision").inputValue(),"Completed");
  await card.getByRole("button",{name:"Edit Cell revision"}).click();
  await page.getByRole("dialog").getByLabel("Card title").fill("Cell exam review");
  await page.getByRole("dialog").getByRole("button",{name:"Save card"}).click();
  assert.ok(await page.getByText("Cell exam review").count());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.screenshot({path:"/tmp/grid-board-"+width+".png",fullPage:true});
  await page.goto(base+"/chapter/grade-9-biology-cell-reviewed-grid-academic/");
  const figures=page.locator(".sourced-science-figure img");
  assert.equal(await figures.count(),3);
  for(let i=0;i<3;i++) await figures.nth(i).evaluate(el=>el.decode());
  await page.screenshot({path:"/tmp/grid-sourced-cell-"+width+".png"});
  await page.locator(".reader-board-link").click();
  assert.equal(await page.getByRole("dialog").getByLabel("Card title").inputValue(),"The Fundamental Unit of Life");
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(),0);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log("Board and sourced diagrams passed",width);
 }
} finally {await browser.close();}
