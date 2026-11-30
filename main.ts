// Fortune in One Breath — make.fun bounty
// u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// Writes a single original fortune-cookie line for a human living in
// 2026 to /output/entry.txt. The gate requires UTF-8 text of 1 to 80
// characters, not only whitespace. The line is written with no trailing
// newline so the file's character count is exactly the line's length.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORTUNE =
  "The screen will wait; the people beside you, and the quiet hours, will not.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Self-check the sealed gate before writing: 1-80 characters, UTF-8,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
const length = [...FORTUNE].length;
if (length < 1 || length > 80 || FORTUNE.trim().length === 0) {
  throw new Error(`fortune fails the 1-80 character gate: ${length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, FORTUNE, "utf8");

const here = dirname(fileURLToPath(import.meta.url));
void here;
