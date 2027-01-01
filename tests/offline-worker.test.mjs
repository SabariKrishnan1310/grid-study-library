import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";

const source = fs.readFileSync("public/sw.js", "utf8");
async function save(urls) {
  const handlers = {};
  const calls = [];
  const replies = [];
  const deleted = [];
  const self = {
    location: new URL("https://example.org/grid/sw.js"),
    addEventListener: (type, handler) => { handlers[type] = handler; },
  };
  const caches = {
    open: async () => ({ addAll: async (items) => { calls.push(...items); } }),
    delete: async (key) => { deleted.push(key); },
  };
  vm.runInNewContext(source, { self, caches, URL });
  let pending;
  handlers.message({
    data: { type: "SAVE", id: "test-chapter", urls },
    ports: [{ postMessage: (reply) => replies.push(reply) }],
    waitUntil: (promise) => { pending = promise; },
  });
  await pending;
  return { calls, replies, deleted };
}

test("offline saves deduplicate equivalent diagram URLs", async () => {
  const result = await save(["/grid/media/a.svg", "https://example.org/grid/media/a.svg", "/grid/chapter/test/"]);
  assert.deepEqual(result.calls, ["https://example.org/grid/media/a.svg", "https://example.org/grid/chapter/test/"]);
  assert.equal(result.replies[0].ok, true);
});

test("offline saves reject cross-origin URLs", async () => {
  const result = await save(["https://other.example/a.svg"]);
  assert.equal(result.calls.length, 0);
  assert.equal(result.replies[0].ok, false);
  assert.deepEqual(result.deleted, ["grid-chapter-test-chapter"]);
});
