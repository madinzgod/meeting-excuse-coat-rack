// One excuse for missing a meeting, said to the boss, written to
// the judge's gate file. Version 4: the reminder gave him ten
// minutes, and he spent every one forgetting it completely.
// Gate: one English sentence, at most 20 words, 1-150 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, my reminder said 'meeting in 10' and I used all ten to forget it completely.";

if (line.length < 1 || line.length > 150) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
