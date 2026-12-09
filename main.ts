// Friday 5 PM Hotfix: the sharpest one-line commit message — one-line entry for make.fun.
// Writes the commit message to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 77 characters, within the 100-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "fix(auth): Friday 5pm deploy broke logins — patched and guarded before dinner";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
