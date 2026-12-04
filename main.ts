// One Line Only: The Late-for-Work Excuse Contest
// One line: the funniest excuse for being late to work, inside 120 chars.
// The program writes it to /output/entry.txt, exactly as the gate reads it.
import { mkdirSync, writeFileSync } from "node:fs";

// No traffic, no alarm, no flat tyre: the smart home turns on its owner,
// and the excuse sounds exactly like something said at the office door.
const ENTRY =
  "Sorry I'm late — my smart fridge locked the front door until I admitted the milk expired in 2023.";

// Keep the entry valid: 1-120 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-120 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
