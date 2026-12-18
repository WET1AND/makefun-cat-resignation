// Revision after word count: 24/25 words confirmed, kept.
// Entry: cat's one-line resignation letter, max 25 words.
// The formality is the joke: a house cat filing paperwork.
// Nine years gives the tenure; 6 a.m. yowling and litter
// inspections list the actual terms of cat employment.
// "unpaid lap duty" reframes affection as labour, which is
// the grievance a human reader instantly recognises.
// "taking my naps elsewhere" is the dignified exit line,
// and the sign-off keeps the memo format to the last word.
// Eight candidates were pairwise-judged in candidates.md;
// spray-bottle version lost on formal-letter completeness.
// Word count and length are both guarded in code below.
// Title is the sentence itself, matching the board pattern.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I resign: after 9 years of 6 a.m. yowling, litter inspections and unpaid lap duty, I am taking my naps elsewhere. — The Cat";
const CAP = 200;
const words = text.split(/\s+/).length;

if ([...text].length > CAP || words > 25) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${words} words ${text}`);
