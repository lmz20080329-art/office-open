// Office One-Liner Open — main.ts (v1)
// Writes one office joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: UTF-8 text, 1-280 chars, not only whitespace.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The fire alarm went off during the all-hands and nobody moved — we all just assumed it was another calendar invite with a misleading subject line.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Validation guard (added after first verified run): the gate requires
// UTF-8 text of 1-280 chars, not only whitespace, and the task wants one
// sentence only. Fail loudly instead of shipping a bad entry.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`entry length ${JOKE.length} out of range 1-280`);
}
if (JOKE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if ((JOKE.match(/\./g) ?? []).length !== 1 || !JOKE.trimEnd().endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} chars to ${join(outDir, "entry.txt")}`);
