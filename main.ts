// Three ordinary ingredients, one small technique that changes everything.
// The dish: eggs cooked gently, butter taken to brown and foaming, and
// Parmesan added at the very end so it melts rather than fries.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ingredients = ["Eggs", "butter", "Parmesan"] as const;

// The elevating trick is technique only — browned butter and patience —
// so no fourth ingredient sneaks into the dish.
const trick =
  "stir low and slow to silk-soft curds, fold in foaming brown butter, " +
  "snow Parmesan over — diner eggs, tasting-menu manners.";

function recipeLine(): string {
  if (ingredients.length !== 3) {
    throw new Error("the recipe must name exactly three ingredients");
  }
  return `${ingredients.join(", ")}: ${trick}`;
}

function main(): void {
  const line = recipeLine();
  if (line.length < 1 || line.length > 160) {
    throw new Error(`recipe line must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("recipe must be a single line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
