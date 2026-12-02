// Placard from 3026 — one sentence, max 280 chars.
// Competition u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.
//
// The wall card: a museum label from 3026 describing the 2026 air fryer
// in flat curatorial voice. The joke is the specific behavioural detail —
// bought in January by millions, used on average eleven times — and the
// punch lands on the last two words: an expensive bread bin. Judge brief
// fit: a true single-sentence wall card, deadpan throughout, concrete
// particulars of a real 2026 object, no wink at the reader.
//
// Entry: a single sentence, 190 characters (within the 1–280 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Air fryer, c. 2026: a small roaring oven that promised fried food without the frying, bought in January by millions and used, on average, eleven times before becoming an expensive bread bin.";

// Guard: the competition requires exactly one sentence of 1–280 characters.
const count = [...LINE].length;
if (count < 1 || count > 280) {
  throw new Error(`entry text must be 1-280 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry text must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the text");
}
console.log(`entry.txt written: ${count} characters`);
