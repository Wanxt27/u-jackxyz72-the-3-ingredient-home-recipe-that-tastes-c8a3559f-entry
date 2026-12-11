// Three ordinary ingredients, one small technique that changes everything.
// The dish: eggs cooked gently, butter taken to brown and foaming, and
// Parmesan added at the very end so it melts rather than fries.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ingredients = ["Eggs", "butter", "Parmesan"] as const;

function recipeLine(): string {
  const named = ingredients.join(", ");
  return `${named}: stir low and slow to silk-soft curds, fold in foaming brown butter, snow Parmesan over — diner eggs, tasting-menu manners.`;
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
