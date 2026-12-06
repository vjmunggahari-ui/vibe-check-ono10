// vibe-check-ono10 — Vibe Check (make.fun u-pucuys-vibe-check-d15fe71b)
//
// Fix-1: new angle. The LICENSE gag is gone — this line names three
// concrete absurdities of THIS repo instead: the LICENSE copyrights the
// code to a 44-character wallet address (no human name anywhere), the
// freshness proof is a 96-character hex string from a drand beacon, and
// the entire product is one sentence describing itself.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A repo whose author is a wallet address, whose freshness is a 96-character hex string, and whose entire product is one sentence about itself.";

// Self-check the entry contract: one sentence, 1-199 chars, no newline.
// If the line ever drifts out of spec, fail loudly instead of shipping it.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry line out of spec: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Read-back self-check, extended: the file must contain exactly the line,
// byte for byte; the line must be pure ASCII (so byte count == char count,
// making the 1-199 limit unambiguous) and exactly one sentence (a single
// period, which ends the line).
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line");
}
if (Buffer.byteLength(written, "utf8") !== written.length) {
  throw new Error("entry line is not pure ASCII");
}
if ((written.match(/\./g) ?? []).length !== 1 || !written.endsWith(".")) {
  throw new Error("entry line is not exactly one sentence");
}
