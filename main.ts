// The Perfect Iced Matcha Latte in Grams — a short DIY recipe in grams.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Iced Matcha Latte (354 g)
4 g ceremonial matcha, 50 g water at 80°C, 170 g cold whole milk, 10 g honey, 120 g ice.
1) Sift matcha into a bowl. Add 15 g water; whisk to a paste. Add remaining 35 g; whisk in a fast W 20 seconds, foamy, no lumps. Stir in honey while warm.
2) Fill a 400 ml glass with ice, add milk, then pour matcha slowly over a spoon's back to layer on top. Stir once.
Tip: 80°C, never boiling—hotter makes matcha bitter; a 4:50 shot stays vivid under 170 g milk.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 500) throw new Error(`gate: ${chars} chars, need 1-499`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // The grams must add up: 4+50+170+10+120 = 354 g total;
  // the whisking water splits 15+35 = 50 g.
  if (4 + 50 + 170 + 10 + 120 !== 354) throw new Error("total grams do not add up");
  if (15 + 35 !== 50) throw new Error("water split does not add up");
  const required = [
    "354 g",
    "4 g ceremonial matcha",
    "50 g water at 80°C",
    "170 g cold whole milk",
    "10 g honey",
    "120 g ice",
    "Sift matcha into a bowl",
    "Add 15 g water; whisk to a paste",
    "remaining 35 g",
    "fast W 20 seconds",
    "Stir in honey while warm",
    "400 ml glass with ice",
    "spoon's back to layer on top",
    "Tip: 80°C, never boiling",
    "4:50 shot",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
