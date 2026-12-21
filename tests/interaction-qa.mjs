import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const results = [];
const check = async (name, run) => {
  try {
    await run();
    results.push({ name, ok: true });
  } catch (error) {
    results.push({ name, ok: false, error: String(error) });
  }
};
try {
  await check(
    "Search failure, retry, focus trap and keyboard dismissal",
    async () => {
      const context = await browser.newContext({ serviceWorkers: "block" });
      const page = await context.newPage();
      await page.goto(base);
      await page.route("**/search-index.json", (route) =>
        route.fulfill({ status: 503, body: "Unavailable" }),
      );
      const trigger = page.getByRole("button", { name: "Search library" });
      await trigger.click();
      await page.getByText("The search index could not be loaded.").waitFor();
      await page.unroute("**/search-index.json");
      await page.getByRole("button", { name: "Retry" }).click();
      await page
        .getByRole("link", { name: /Data Literacy/ })
        .first()
        .waitFor();
      await page
        .getByRole("textbox", { name: "Search topics, chapters or subjects" })
        .press("Shift+Tab");
      assert.ok(
        await page.evaluate(() =>
          document.activeElement?.closest('[role="dialog"]'),
        ),
      );
      await page.keyboard.press("Escape");
      assert.equal(
        await page.getByRole("dialog", { name: "Search library" }).count(),
        0,
      );
      assert.equal(
        await page.evaluate(() =>
          document.activeElement?.getAttribute("aria-label"),
        ),
        "Search library ⌘ K",
      );
      await context.close();
    },
  );
  await check(
    "Offline download, disconnected reading and removal",
    async () => {
      const context = await browser.newContext();
      const page = await context.newPage();
      const route =
        "/chapter/grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet/";
      await page.goto(base + route);
      await page.getByRole("button", { name: "Download offline" }).click();
      await page.getByText("Chapter saved for offline reading").waitFor();
      await context.setOffline(true);
      await page.goto(base + route);
      assert.ok((await page.locator(".katex").count()) > 0);
      await page.getByRole("button", { name: "Remove offline copy" }).click();
      await page.getByText("Offline copy removed").waitFor();
      assert.equal(
        (await page.evaluate(() => caches.keys())).filter((k) =>
          k.startsWith("grid-chapter-"),
        ).length,
        0,
      );
      await context.close();
    },
  );
  await check("Offline library removes orphaned caches", async () => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const id = "grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet";
    await page.goto(base + "/chapter/" + id + "/");
    await page.getByRole("button", { name: "Download offline" }).click();
    await page.getByText("Chapter saved for offline reading").waitFor();
    await page.evaluate(async () => {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        registrations.map((registration) => registration.unregister()),
      );
    });
    await page.goto(base + "/offline/");
    await page.getByRole("button", { name: "Remove" }).click();
    await page.getByText(/No offline chapters yet/).waitFor();
    assert.ok(
      !(await page.evaluate(() => caches.keys())).includes(
        "grid-chapter-" + id,
      ),
    );
    await context.close();
  });
  await check("Theme import validation and persisted selection", async () => {
    const context = await browser.newContext({ serviceWorkers: "block" });
    const page = await context.newPage();
    await page.goto(base + "/appearance/");
    const file = page.locator('input[type="file"]');
    await file.setInputFiles({
      name: "invalid.json",
      mimeType: "application/json",
      buffer: Buffer.from('{"name":"bad"}'),
    });
    await page
      .getByRole("status")
      .getByText(/Invalid theme/)
      .waitFor();
    await page.getByRole("button", { name: /Editorial Style/ }).click();
    await page.reload();
    await page.getByLabel("Theme name").waitFor();
    await page.waitForFunction(
      () => document.documentElement.dataset.style === "editorial-style",
    );
    assert.equal(
      await page.getByLabel("Theme name").inputValue(),
      "Editorial Style",
    );
    await file.setInputFiles({
      name: "large.json",
      mimeType: "application/json",
      buffer: Buffer.alloc(70000, 32),
    });
    await page
      .getByRole("status")
      .getByText(/exceeds/)
      .waitFor();
    await context.close();
  });
  await check("Homepage settings invalid files, reset and export", async () => {
    const context = await browser.newContext({ serviceWorkers: "block" });
    const page = await context.newPage();
    await page.goto(base + "/studio/");
    await page.getByLabel("Import settings").setInputFiles({
      name: "bad.json",
      mimeType: "application/json",
      buffer: Buffer.from('{"sections":["unknown"]}'),
    });
    await page.getByText("Could not import settings").waitFor();
    await page.getByLabel("Headline").fill("QA title");
    await page.getByRole("button", { name: "Reset" }).click();
    assert.notEqual(await page.getByLabel("Headline").inputValue(), "QA title");
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export settings" }).click();
    assert.equal((await download).suggestedFilename(), "home.json");
    await context.close();
  });
  await check("Exam packs and reordering", async () => {
    const context = await browser.newContext({ acceptDownloads: true });
    const page = await context.newPage();
    await page.goto(base + "/exams/");
    await page.getByLabel("Name your exam list").fill("QA pack");
    await page.getByRole("button", { name: "Create list" }).click();
    const select = page.getByLabel("Add chapter");
    await select.selectOption({ index: 1 });
    await select.selectOption({ index: 1 });
    await page.getByRole("button", { name: "Move down" }).first().click();
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "PDF", exact: true }).click();
    const file = await download;
    const bytes = await fs.readFile(await file.path());
    assert.equal(bytes.subarray(0, 4).toString(), "%PDF");
    await page.getByRole("button", { name: "Delete list" }).click();
    await page.getByRole("button", { name: "Cancel" }).click();
    assert.ok(
      await page.getByRole("button", { name: "Delete list" }).isVisible(),
    );
    await context.close();
  });
  await check(
    "Math fixture, alignment, chemistry and streamed completion",
    async () => {
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.goto(base + "/qa-math.html");
      assert.ok((await page.locator(".katex-display").count()) >= 3);
      assert.equal(await page.locator(".math-error").count(), 0);
      for (let i = 0; i < 4; i++)
        await page.getByRole("button", { name: "Next chunk" }).click();
      assert.ok((await page.locator("#stream .katex").count()) === 1);
      await page.getByLabel("Plain input").fill("\\(x+1\\)");
      assert.equal(
        await page.getByLabel("Plain input").inputValue(),
        "\\(x+1\\)",
      );
      await context.close();
    },
  );
  await check(
    "Subject navigation, history and adversarial filters",
    async () => {
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.goto(base + "/library/?subject=invalid");
      await page.getByRole("heading", { name: "Study Library" }).waitFor();
      await page
        .getByRole("button", { name: "Mathematics", exact: true })
        .click();
      await page
        .getByRole("heading", { name: "Mathematics", exact: true })
        .waitFor();
      await page.getByRole("button", { name: "Science", exact: true }).click();
      await page.goBack();
      await page
        .getByRole("heading", { name: "Mathematics", exact: true })
        .waitFor();
      await page.goForward();
      await page
        .getByRole("heading", { name: "Science", exact: true })
        .waitFor();
      const filter = page.getByRole("textbox", { name: "Filter chapters" });
      await filter.fill("  العربية 🧪 <script>  ".repeat(20));
      await page.getByText("No chapters match these filters.").waitFor();
      await page.getByRole("button", { name: "Clear filters" }).click();
      await page.getByRole("heading", { name: "Study Library" }).waitFor();
      await filter.fill("   ");
      assert.ok((await page.locator(".chapter-group").count()) > 0);
      await context.close();
    },
  );
  await check(
    "Reader bookmarks and focus mode expose their state",
    async () => {
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.goto(
        base +
          "/chapter/grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet/",
      );
      const save = page.getByRole("button", { name: "Save chapter" });
      assert.equal(await save.getAttribute("aria-pressed"), "false");
      await save.click();
      assert.equal(await save.getAttribute("aria-pressed"), "true");
      await page.reload();
      await page.waitForFunction(
        () =>
          document
            .querySelector('[aria-label="Save chapter"]')
            ?.getAttribute("aria-pressed") === "true",
      );
      await save.click();
      const focus = page.getByRole("button", { name: "Reading mode" });
      await focus.click();
      assert.equal(
        await page
          .getByRole("button", { name: "Exit focus" })
          .getAttribute("aria-pressed"),
        "true",
      );
      await context.close();
    },
  );
  await check("Custom theme creation and deletion confirmation", async () => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(base + "/appearance/");
    await page.getByRole("button", { name: "New theme" }).click();
    await page.getByRole("button", { name: "Save and apply" }).click();
    await page.getByRole("button", { name: "Delete saved" }).click();
    await page.getByRole("button", { name: "Cancel" }).click();
    await page.getByRole("button", { name: "Delete saved" }).click();
    await page.getByRole("button", { name: "Confirm deletion" }).click();
    await page.getByRole("status").getByText("Saved theme deleted").waitFor();
    assert.equal(
      await page
        .getByRole("button", { name: "My theme Reading style" })
        .count(),
      0,
    );
    await context.close();
  });
  await check(
    "Practice answers expose their current disclosure state",
    async () => {
      const context = await browser.newContext();
      const page = await context.newPage();
      for (const slug of [
        "english-grammar-300-practice",
        "reported-speech-flashcards",
      ]) {
        await page.goto(base + "/chapter/" + slug + "/");
        const show = page
          .locator("summary")
          .filter({ hasText: "Show answer" })
          .first();
        await show.focus();
        await page.keyboard.press("Enter");
        const hide = page.getByText("Hide answer", { exact: true }).first();
        await hide.waitFor();
        assert.equal(
          await hide.locator("..").evaluate((el) => el.parentElement.open),
          true,
        );
        await page.keyboard.press("Space");
        await page.getByText("Show answer", { exact: true }).first().waitFor();
        const disclosures = page.locator(".chapter-content details");
        const count = await disclosures.count();
        for (let i = 0; i < count; i++) {
          const detail = disclosures.nth(i);
          await detail.locator("summary").click();
          assert.equal(await detail.evaluate((el) => el.open), true);
          assert.equal(
            await detail.getByText("Hide answer", { exact: true }).isVisible(),
            true,
          );
          await detail.locator("summary").click();
          assert.equal(await detail.evaluate((el) => el.open), false);
        }
      }
      await context.close();
    },
  );
  await check("Not-found page recovery", async () => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(base + "/404.html");
    await page
      .getByRole("heading", { name: "This resource could not be found." })
      .waitFor();
    await page.getByRole("link", { name: "Browse library" }).click();
    await page.getByRole("heading", { name: "Study Library" }).waitFor();
    await context.close();
  });
} finally {
  await browser.close();
}
console.log(JSON.stringify(results, null, 2));
await fs.mkdir("reports", { recursive: true });
await fs.writeFile(
  "reports/interaction-qa.json",
  JSON.stringify(results, null, 2),
);
if (results.some((r) => !r.ok)) process.exitCode = 1;
