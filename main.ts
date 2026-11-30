// Cat Hotel Review: One Line, No Mercy
// Writes one line — a cat's hotel review of its human — to entry.txt.
// The review rates the stay like a hotel guest: staff, bed, food, service.
// The punch is the contradiction: a scathing review that ends in a lifetime rebooking.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The staff charges \u2018cuddles\u2019 as a checkout fee, the bed is 70% laundry, and the room-service menu has one item: kibble. I have rebooked for life.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
