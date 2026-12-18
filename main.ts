// One excuse for missing a meeting, said to the boss, written to
// the judge's gate file. Version 1: the calendar reminder was so
// polite that he read the meeting as an invitation he could skip.
// Gate: one English sentence, at most 20 words, 1-150 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, my calendar reminded me so politely I thought the meeting was optional.";

if (line.length < 1 || line.length > 150) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
