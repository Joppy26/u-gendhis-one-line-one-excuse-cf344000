// One Line, One Excuse — make.fun entry
// Writes a single funny sentence excusing a game studio's latest delay
// to /output/entry.txt. Deterministic: same output on every run.
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "We are delaying the launch again because the final boss unionized, and until his nap schedule and dental plan are settled, our lawyers say nobody is allowed to fight him.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
