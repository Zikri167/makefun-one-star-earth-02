import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "1 star for Planet Earth: the pool covers 71% of the property, every sip is salt, sharks work the deep end, and 8 billion guests fight over the dry bit.";

function points(text: string): number {
  return Array.from(text).length;
}

function checkReview(text: string): void {
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("review must be trimmed and non-empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must stay on one line");
  }
  const n = points(text);
  if (n < 1 || n > 159) {
    throw new Error(`review length ${n} outside 1..159`);
  }
}

checkReview(REVIEW);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");

const back = readFileSync(outPath, "utf8");
checkReview(back);
if (back !== REVIEW || points(back) !== points(REVIEW)) {
  throw new Error("entry.txt round-trip mismatch");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(REVIEW, "utf8")) {
  throw new Error("entry.txt byte length mismatch");
}
