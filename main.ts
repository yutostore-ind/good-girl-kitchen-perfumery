import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Good Girl-inspired kitchen perfume (30 g)
Use cosmetic-grade, pre-diluted fragrance oils: almond, coffee, tuberose, jasmine sambac, tonka bean, cacao, vanilla — no other notes.
Weigh into a clean glass bottle (0.1 g scale): perfumer's alcohol 24.0 g; tuberose 1.2 g; jasmine sambac 0.9 g; coffee 0.9 g; tonka bean 0.9 g; vanilla 0.9 g; almond 0.6 g; cacao 0.6 g. Total 30.0 g.
1. Alcohol first, then cacao, coffee, almond, tonka, vanilla; swirl 30 seconds. Add tuberose and jasmine last; cap, shake gently 1 minute. Never heat.
2. Label with date. Macerate cool and dark 14 days, shaking gently daily; cure 7 more days undisturbed (21 total) before use.
3. Patch test: dab a drop inside your elbow, wait 24 hours; skip if redness, itching or burning appears. Keep from eyes, broken skin, flames, children; stop if irritation develops.
Tuberose-jasmine leads, coffee-cacao warms the middle, sweet almond-tonka-vanilla lingers.`;

const grams = [24.0, 1.2, 0.9, 0.9, 0.9, 0.9, 0.6, 0.6];
const total = grams.reduce((sum, g) => sum + g, 0);
if (entry.length < 1 || entry.length > 1000) throw new Error("entry must be 1-1000 characters");
if (Math.abs(total - 30.0) > 1e-9) throw new Error("grams must total 30.0 g");
for (const note of ["almond", "coffee", "tuberose", "jasmine sambac", "tonka", "cacao", "vanilla"]) {
  if (!entry.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters`);
