import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { validEvidenceReference } from "../scripts/content/evidence-reference.mjs";

test("certification evidence is local and version matched", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "grid-evidence-"));
  try {
    fs.writeFileSync(path.join(root, "review.md"), "review");
    const hash = createHash("sha256").update("review").digest("hex");
    assert.equal(validEvidenceReference("review.md#sha256=" + hash, root), true);
    assert.equal(validEvidenceReference("review.md", root), false);
    assert.equal(validEvidenceReference("../review.md#sha256=" + hash, root), false);
    fs.writeFileSync(path.join(root, "review.md"), "changed");
    assert.equal(validEvidenceReference("review.md#sha256=" + hash, root), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
