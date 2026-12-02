// Sell Sunscreen to a Vampire
// make.fun bounty u-azazex-sell-sunscreen-to-a-vampire-77171bae
// Writes the one line that gets a vampire to buy sunscreen (1-199 chars)
// to /output/entry.txt. Node 22 stdlib only, no network, no input.
// Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: the twist is on the vampire's own problem — after six hundred
// years undead, the one thing that can still kill him is a sunny afternoon.
// SPF 5000 is sold as the fix, with a benefit a vampire would actually pay
// for: lunch outdoors. Sunscreen and vampire are both unmistakable, no
// coffin, mirror or garlic joke, and it reads in a single breath.
const ENTRY =
  "Six hundred years undead, and the only thing that can still kill you is a sunny afternoon — SPF 5000: immortality, now with lunch outdoors.";

// Gate (per competition.yaml): UTF-8 text, 1-199 chars, not only whitespace,
// single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} chars, must be 1-199`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence, one breath: the line must end in a single full stop and
// contain no other sentence-ending punctuation.
if (!ENTRY.endsWith(".") || (ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
