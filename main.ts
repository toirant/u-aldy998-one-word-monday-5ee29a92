// One Word Monday — u-aldy998-one-word-monday-5ee29a92
//
// The whole contest turns on a single choice, so the choice is everything.
// "Unpaused" lands the Monday feeling at once: the weekend was a pause,
// and Monday presses play again — alarms, inboxes, obligations, all resumed.
// It is fresh rather than the obvious "tired" or "ugh", it carries wit
// rather than bitterness, and it works entirely on its own.
//
// The program writes exactly that one word to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 16 characters, not only whitespace; "Unpaused" is 8 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Unpaused";

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 16 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${JSON.stringify(ENTRY)} (${chars} chars)`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry: ${ENTRY} (${chars} chars)`);
