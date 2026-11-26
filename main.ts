// Funniest One-Line Performance Review — entry program.
// Writes the single review line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Exceeds Expectations: gave me his job, proofread none of it, then asked for a raise on my output — promote him before HR reads this review.";

// Gate guard: the entry must be a single line of 1–140 characters.
if (review.length < 1 || review.length > 140 || review.includes("\n")) {
  throw new Error(`review is ${review.length} chars; must be 1–140, single line`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(review);
