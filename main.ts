// One excuse for missing a meeting, said to the boss, written to
// the judge's gate file. Version 5: he rehearsed his update so
// well he fully convinced himself he had already given it.
// Gate: one English sentence, at most 20 words, 1-150 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I rehearsed my update so well I convinced myself I'd already given it.";

if (line.length < 1 || line.length > 150) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
