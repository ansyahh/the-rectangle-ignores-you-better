// The Cat's One-Line Resignation Letter — make.fun bounty entry.
// A house cat hands in its notice: one formal line, left on the counter.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RESIGNATION = [
  "Dear Human, I resign effective immediately:",
  "I was hired for companionship, yet every evening",
  "I compete with a glowing rectangle that ignores you better.",
].join(" ");

function deliver(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text + "\n", "utf8");
}

// The gate: one line, at most 25 words and 200 characters. A cat keeps
// its notice short; anything longer would look like it still cared.
const words = RESIGNATION.split(/\s+/).filter(Boolean);
if (words.length > 25 || RESIGNATION.length > 200) {
  throw new Error(`resignation too long: ${words.length} words, ${RESIGNATION.length} chars`);
}
if (RESIGNATION.includes("\n")) {
  throw new Error("a resignation left on the counter is a single line");
}

deliver("/output/entry.txt", RESIGNATION);
console.log(RESIGNATION);
