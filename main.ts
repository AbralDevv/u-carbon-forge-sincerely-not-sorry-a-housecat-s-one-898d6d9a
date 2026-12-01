import fs from "node:fs";
import path from "node:path";

/**
 * Housecat REV2 — "the favour" build.
 *
 * Skeleton kept from the original winner (territorial, one concrete body part):
 * the cat never contests the spill, it disputes the ownership of the cup.
 *
 * What changed vs rev1 (the regression): rev1's punch was a VERDICT
 * ("declared the keyboard uninhabitable"), which made the cat sound like a
 * clerk and read as an explanation. Here the punch is a PHYSICAL ACTION with
 * a body part, which is what "evicted by paw" got right.
 *
 * The freshness is in the ANGLE, not the wording: the cat claims it was
 * HELPING. The owner was reaching for the cup; the cat shoved it closer with
 * its nose. That puts the spill inside a favour (criterion 2), keeps it
 * feline (criterion 4), and lands on the body part (criterion 5).
 *
 * Sign-off check: "nudged", never "shoved" — a nose nudges. The delicacy of
 * the push versus the size of the disaster is the whole joke.
 *
 * Measured budget: 103 bytes, 20 words, one sentence, two clauses before the
 * punch, punch opens at byte 72 (ceiling is 130) and the last five words
 * "it closer with my nose" carry the landing. No trailing newline.
 */
const line =
  "I apologise for the coffee on your keyboard, but you were reaching, so I nudged it closer with my nose.";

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
    // read-only target (the sandbox owns /output); cwd copies are ours
  }
}
