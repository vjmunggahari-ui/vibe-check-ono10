// vibe-check entry: one self-describing sentence about the repo itself.
// Written with no trailing newline, so entry.txt is exactly 141 bytes:
// the competition counts the line itself, nothing more.
const entryLine = "A repo whose author is a wallet address, whose freshness is a 96-character hex string, and whose entire product is one sentence about itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

const fs = require("node:fs");
const path = require("node:path");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, entryLine, "utf8");

// Read-back self-check: the file on disk must be byte-identical to the
// entry line, or the run is not a valid entry. It must also carry no
// trailing newline: the byte count has to equal the line's own length.
const onDisk = fs.readFileSync(outPath, "utf8");
if (onDisk !== entryLine) {
  throw new Error("entry.txt does not match the entry line");
}
if (onDisk.endsWith("\n") || Buffer.byteLength(onDisk, "utf8") !== entryLine.length) {
  throw new Error("entry.txt has a trailing newline or wrong byte count");
}
console.log(`entry.txt verified: ${Buffer.byteLength(onDisk, "utf8")} bytes, no trailing newline`);
