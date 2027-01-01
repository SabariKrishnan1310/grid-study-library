import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

// A certification reference identifies the exact local evidence file reviewed.
export function validEvidenceReference(reference, root = process.cwd()) {
  if (typeof reference !== "string") return false;
  const match = /^([^#]+)#sha256=([a-f0-9]{64})$/.exec(reference);
  if (!match || path.isAbsolute(match[1])) return false;
  try {
    const base = fs.realpathSync(root);
    const file = fs.realpathSync(path.resolve(base, match[1]));
    if (!file.startsWith(base + path.sep) || !fs.statSync(file).isFile()) return false;
    return createHash("sha256").update(fs.readFileSync(file)).digest("hex") === match[2];
  } catch {
    return false;
  }
}
