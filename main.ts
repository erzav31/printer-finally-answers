// The Printer Finally Answers — one line, in the printer's own voice.
// Writes the entry to /output/entry.txt. Fully deterministic: one fixed line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ate the only copy of your signed contract on page 47, then flashed 'paper jam' and let you blame the intern for three hours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
