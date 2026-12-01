import { mkdirSync, writeFileSync } from "node:fs";

const line = "I apologise for the coffee on your keyboard, but you left a cup on my nap spot, and in this house squatters are evicted by paw.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
