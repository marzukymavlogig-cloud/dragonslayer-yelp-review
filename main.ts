// Your Game Character's One-Line Yelp Review of How You Play
// A dragonslayer reviews the player who controls him: star-rating energy,
// one concrete habit (hoarding healing potions "for later"), and the joke
// that "later" apparently means the funeral.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "★☆☆☆☆ Dragonslayer for hire, currently deceased: my player hoarded 99 healing potions 'for later,' watched a tutorial rat kill me, and is saving them for my funeral.";

// Gate guard: one line, 1–199 characters, never only whitespace.
if (review.includes("\n") || [...review].length > 199 || review.trim() === "") {
  throw new Error("review must be a single line of at most 199 characters");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
console.log(`(${[...review].length} characters)`);
