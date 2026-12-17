// Writes the 178-character cold brew concentrate recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Cocoa Cold Brew: stir 60g coarse coffee (sea-salt grind) into 480g cold water (1:8). Fridge 16h, paper-strain, dilute 1:2 in water. Secret: 1g salt in the jar cancels bitterness.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
