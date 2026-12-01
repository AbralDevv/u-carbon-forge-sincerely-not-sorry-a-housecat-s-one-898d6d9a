import fs from "node:fs";
import path from "node:path";

// Housecat REV1 — landlord move: condemnation / uninhabitable.
// Skeleton kept: territorial-landlord, unapologetic cat, one concrete cat detail.
// Changed move: building-condemnation verdict (not squatter eviction).
// Punch: "declared the keyboard uninhabitable" — administrative frame flips the sentence.
// Punch carrier: the verdict "declared the keyboard uninhabitable" is the joke — it closes
// on an administrative condemnation, so the cat never offers a repair and the last words land.
const line =
  "I apologise for the coffee on your keyboard, but your cup claimed my sunny throne, so I declared the keyboard uninhabitable.";

const targets = [
  "/output/entry.txt",
  path.join(process.cwd(), "output", "entry.txt"),
  path.join(process.cwd(), "entry.txt"),
];

for (const t of targets) {
  try {
    fs.mkdirSync(path.dirname(t), { recursive: true });
    fs.writeFileSync(t, line, "utf8");
  } catch {
    // ignore unwritable targets (the sandbox owns /output; cwd copies are ours)
  }
}
