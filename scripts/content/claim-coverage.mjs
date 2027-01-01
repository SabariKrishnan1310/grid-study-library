import { createHash } from "node:crypto";
import matter from "gray-matter";
import { reviewUnits } from "./review-packet.mjs";
import { validEvidenceReference } from "./evidence-reference.mjs";
const hash = text => createHash("sha256").update(text).digest("hex");

// A unit can contain several claims. The reviewer must attest to all claims
// in that exact unit and cite the local evidence for the comparison.
export function claimCoverage(resourceId, raw, reviews = [], root = process.cwd()) {
  const units = reviewUnits(matter(raw).content);
  const record = reviews.find(r => r.resourceId === resourceId && r.sourceHash === hash(raw));
  const entries = new Map((record?.units || []).map(u => [u.index, u]));
  const verified = units.filter(unit => {
    const r = entries.get(unit.index);
    return r?.sha256 === unit.sha256 && r.status === "verified" &&
      r.allClaimsChecked === true && Array.isArray(r.evidence) && r.evidence.length > 0 &&
      r.evidence.every(e => validEvidenceReference(e, root));
  }).length;
  return { units: units.length, verified, complete: units.length > 0 && verified === units.length };
}
