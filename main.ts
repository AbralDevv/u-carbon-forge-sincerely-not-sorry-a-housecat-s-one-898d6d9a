import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const ENTRY =
  "I apologise for the coffee on your keyboard, but you left a cup on my nap spot, and in this house squatters are evicted by paw.";

// Self-enforce the competition gate before writing anything.
function validate(entry: string): void {
  if (entry.trim().length === 0) throw new Error("entry is empty or whitespace only");
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`entry length ${entry.length} outside 1-200`);
  }
  if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");
  // Exactly one sentence: one terminal stop, at the very end.
  const stops = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (stops.length !== 1 || !/[.!?]$/.test(entry)) {
    throw new Error(`entry must be exactly one sentence (found ${stops.length} terminators)`);
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
