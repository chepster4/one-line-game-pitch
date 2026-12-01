// Entry for "Pitch a Game in One Line" (make.fun).
// Writes a single original game pitch line to /output/entry.txt.
// Node 22, standard library only. No network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "CREASE: fold the map to walk through it — every crease a shortcut, every tear a dead end.";

// The gate only accepts UTF-8 text of 1–140 characters, not only whitespace.
// Check our own line before writing so a bad edit can never ship an invalid entry.
const length = [...PITCH].length;
if (length < 1 || length > 140 || PITCH.trim().length === 0) {
  throw new Error(`pitch must be 1-140 characters, got ${length}`);
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the pitch line, nothing else.
writeFileSync(OUTPUT_PATH, PITCH, "utf8");
console.error(`wrote ${length} characters to ${OUTPUT_PATH}`);
