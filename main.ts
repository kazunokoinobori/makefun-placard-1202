// Placard from 3026: the air fryer, explained to the future.
//
// A thousand years from now, a museum visitor reads about a small
// roaring oven from 2026. It promised fried food without the frying,
// millions bought one in January, and on average each was used
// eleven times before retiring as an expensive bread bin. The joke
// is archaeology applied to a kitchen gadget: a solemn label for a
// very unserious fate.
//
// The runner below treats the placard text as precious cargo. It
// checks the length window, checks the line is unbroken, and only
// then writes it to entry.txt, one trailing newline included.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Air fryer, c. 2026: a small roaring oven that promised fried food without the frying, bought in January by millions and used, on average, eleven times before becoming an expensive bread bin.";

const RULES = { minLength: 1, maxLength: 280, fileName: "entry.txt" };

function validatePlacard(text: string): string | null {
  if (text.length < RULES.minLength) return `too short: ${text.length} chars`;
  if (text.length > RULES.maxLength) return `too long: ${text.length} chars`;
  if (text.includes("\n")) return "contains a line break";
  return null;
}

const fault = validatePlacard(PLACARD);
if (fault !== null) {
  console.error(`placard entry rejected (${fault})`);
  process.exit(1);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, RULES.fileName), PLACARD + "\n", "utf8");
console.log(`placard saved: ${PLACARD.length} characters`);
