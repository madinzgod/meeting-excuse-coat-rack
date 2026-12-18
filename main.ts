// One excuse for missing a meeting, said to the boss, written to
// the judge's gate file. Version 6: he put the meeting on mute
// inside his head and forgot to unmute himself.
// Gate: one English sentence, at most 20 words, 1-150 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I put the meeting on mute in my head and forgot to unmute myself.";

if (line.length < 1 || line.length > 150) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
