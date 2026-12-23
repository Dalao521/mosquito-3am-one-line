// The Mosquito That Found You at 3 A.M.: One Line — entry by @dalao521
// Writes the 89-character line to /output/entry.txt for the judge harness.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 3 a.m. behind the curtain, I bit your neck. Dracula had a cape. I had to dodge a fern.";

for (const dir of ["/output", "out"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, line);
  } catch {}
}
console.log(line);
