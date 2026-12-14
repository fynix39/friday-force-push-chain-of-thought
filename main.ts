import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I force-pushed main on Friday; the missing commits are now my chain-of-thought: extensive, confident, unavailable.";

// Gate self-check: one line, 1-200 characters, and the force-push,
// main and Friday beats all recognisable before anything is written.
const chars = [...entry].length;
if (chars < 1 || chars > 200) throw new Error(`entry length ${chars} outside 1-200`);
if (entry.includes("\n")) throw new Error("entry must be a single line");
for (const beat of ["force-pushed", "main", "Friday"]) {
  if (!entry.includes(beat)) throw new Error(`entry is missing "${beat}"`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
