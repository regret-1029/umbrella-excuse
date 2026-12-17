import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't vanish; I left you for the coat rack — you only hold me when it's raining, he holds me all year and never flips me inside-out in a storm.";

// Gate: entry.txt must be UTF-8, 1-280 characters, not only whitespace.
// Write the line alone, with no trailing newline.
const ENTRY_FILE = "entry.txt";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, ENTRY_FILE), line, "utf8");
console.log(line);
