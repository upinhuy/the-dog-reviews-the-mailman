// The Dog Reviews the Mailman — entry program.
//
// Writes one funny one-line review, in a dog's voice, about the mailman
// to /output/entry.txt. The line must be a single line of 1-200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star: he comes every day, drops paper instead of bacon, and sprints from my bark like the gate is lava. Still the best part of my day — don't tell the squirrel.";

// The gate requires exactly one line of 1-200 characters, not only whitespace.
if (review.includes("\n") || review.length < 1 || review.length > 200) {
  throw new Error(`review must be one line of 1-200 characters, got ${review.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
