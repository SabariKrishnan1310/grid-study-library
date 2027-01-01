import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const ids = ["grade-9-maths-probability-reviewed", "grade-9-probability-guided"]
  .flatMap(prefix => ["academic", "revision", "recall"].map(tier =>
    prefix.includes("reviewed") ? prefix + "-grid-" + tier : prefix + "-" + tier));
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 780 } });
  const errors = [];
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  page.on("response", res => { if (res.status() >= 400) errors.push(res.status() + " " + res.url()); });
  for (const id of ids) {
    await page.goto(base + "/chapter/" + id + "/");
    const lab = page.getByRole("region", { name: "Roll a fair die" });
    await lab.waitFor();
    const reset = lab.getByRole("button", { name: "Reset" });
    assert.equal(await reset.isDisabled(), true);
    for (const n of [1, 10, 100]) {
      await lab.getByRole("button", { name: "Roll " + n + (n === 1 ? " time" : " times") }).click();
    }
    const values = await lab.locator("tbody td").allTextContents();
    assert.equal(values.length, 6);
    assert.equal(values.reduce((sum, x) => sum + Number(x), 0), 111);
    await lab.getByLabel("Compare face").selectOption("6");
    assert.match(await lab.getByRole("status").innerText(), /of 111 rolls/);
    await reset.focus();
    await page.keyboard.press("Enter");
    assert.match(await lab.getByRole("status").innerText(), /No rolls yet/);
    assert.equal(await reset.isDisabled(), true);
    const overflow = await lab.evaluate(el => el.scrollWidth > el.clientWidth + 1);
    assert.equal(overflow, false);
    await page.reload();
    assert.match(await lab.getByRole("status").innerText(), /No rolls yet/);
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ routes: ids.length, viewport: 320, errors }));
} finally { await browser.close(); }
