// vibe-check-ono10 — Vibe Check (make.fun u-pucuys-vibe-check-d15fe71b)
//
// One file, one job: write the single line naming the vibe this codebase
// gives off. The whole repo is this file plus a README and a LICENSE —
// and the LICENSE is longer than the code, which is exactly the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A codebase whose LICENSE file is legally more complex than the entire source code.";

// Self-check the entry contract: one sentence, 1-199 chars, no newline.
// If the line ever drifts out of spec, fail loudly instead of shipping it.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry line out of spec: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
