import { mkdirSync, writeFileSync } from "node:fs";

// Pitch a Game in One Line — make.fun bounty
// u-shino-pitch-a-game-in-one-line-a0014c57
// The winning line: a game where you ARE the patch notes. Specific artifact
// (patch notes) + concrete moment of play (nerfing the hero mid-fight while
// he reads you) + reversal/punchline at the end (he nerfs you back).
// 109 characters, ASCII only, single line, no trailing newline.
const ENTRY =
  "PATCH NOTES: you are the patch notes, nerfing the hero mid-fight while he reads you, until he nerfs you back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
