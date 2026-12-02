import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty "Adulthood, Reviewed in One Sentence"
// (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
const ENTRY = `One star: adulthood promised freedom but delivered bills, back pain, and a Sunday-night dread subscription I can't cancel — would not recommend.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// a single line, and at most 25 words. Fail loudly instead of writing
// an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-160 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.split(/\s+/).length > 25) {
  throw new Error("entry is over 25 words");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
