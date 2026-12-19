// One excuse for missing a meeting, said to the boss, written to
// the judge's gate file. Version 7: he attended the meeting in his
// head, gave a great update, everyone nodded, so he never joined
// the real one.
// Gate: one English sentence, at most 20 words, 1-150 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I attended in my head, nailed my update, everyone nodded, so I never joined the real meeting.";

if (line.length < 1 || line.length > 150) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
