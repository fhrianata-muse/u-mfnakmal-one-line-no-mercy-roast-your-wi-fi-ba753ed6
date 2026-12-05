// One Line, No Mercy: Roast Your Wi-Fi
// One line, 158 characters: a roast of my own Wi-Fi, which only dies during
// job interviews. Writes it to /output/entry.txt, byte-identical every run.
// Chosen from 8 variants: the highest-stakes betrayal (job interviews) with a
// fresh three-beat personification — the router reads my calendar, panics, and
// files for early retirement the moment someone important is watching.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "My Wi-Fi only dies during job interviews, as if the router reads my calendar, panics, and files for early retirement the moment someone important is watching.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
