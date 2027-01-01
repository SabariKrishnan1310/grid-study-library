import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";

test("consolidated map retains its original PDF and accessible key", () => {
  const source = fs.readFileSync("content/chapters/sst-consolidated-map-points.md", "utf8");
  for (const name of ["Taxila", "Hastinapura", "Viratnagara", "Sravasti", "Kausambi",
    "Rajagriha", "Nalanda", "Vaishali", "Pataliputra", "Ujjayini", "Arikamedu"])
    assert.ok(source.includes(name), name);
  const pdf = fs.readFileSync("public/archive/sst-consolidated-map-points.pdf");
  assert.equal(createHash("sha256").update(pdf).digest("hex"),
    "f3d1676668e6fd2c724329b89ed8dbfa247ae2efd417ecc034dd2189cb7a1d41");
});
