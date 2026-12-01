// Sell Ice to a Penguin in One Line
// Writes a single pitch line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic: the same text on every run. No network, no file reads
// outside this repository, no deletion of the output directory itself.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This is not ice, it is a first-class ticket out of the huddle: one cube buys your own private cold spot, and by tomorrow every penguin in the colony will know your name.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory if it is missing, then clear only its
// contents one by one. The directory itself is never removed.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
