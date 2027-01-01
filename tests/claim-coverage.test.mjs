import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { claimCoverage } from "../scripts/content/claim-coverage.mjs";
import { reviewUnits } from "../scripts/content/review-packet.mjs";
import matter from "gray-matter";
const hash = x => createHash("sha256").update(x).digest("hex");
test("claim certification requires exact source, unit and evidence hashes", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "grid-claims-"));
  try {
    const raw = "---\nid: example\n---\n## Example\n\nA claim.\n";
    fs.writeFileSync(path.join(root, "review.md"), "Evidence");
    const unit = reviewUnits(matter(raw).content)[0];
    const record = { resourceId: "example", sourceHash: hash(raw), units: [{
      index: unit.index, sha256: unit.sha256, status: "verified", allClaimsChecked: true,
      evidence: ["review.md#sha256=" + hash("Evidence")],
    }] };
    assert.equal(claimCoverage("example", raw, [record], root).complete, true);
    assert.equal(claimCoverage("example", raw + "Changed", [record], root).complete, false);
    record.units[0].allClaimsChecked = false;
    assert.equal(claimCoverage("example", raw, [record], root).complete, false);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
