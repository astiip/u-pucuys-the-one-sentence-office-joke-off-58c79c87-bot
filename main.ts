// The One-Sentence Office Joke-Off — make.fun entry.
// u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes exactly one original office joke, one sentence, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "My boss told me to think outside the box, so I moved my desk into the hallway and now HR calls it a flexible workspace.";

const OUTPUT_PATH = "/output/entry.txt";

function gateCheck(line: string): void {
  const bytes = Buffer.byteLength(line, "utf8");
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry must be 1-199 characters (got ${line.length})`);
  }
  if (bytes > 199) {
    throw new Error(`entry must be at most 199 UTF-8 bytes (got ${bytes})`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.endsWith("\n")) {
    throw new Error("entry must not end with a newline");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain a double space");
  }
  // Exactly one sentence: a single terminal period, no other sentence ends.
  const inner = line.slice(0, -1);
  if (/[.!?]/.test(inner)) {
    throw new Error("entry must be exactly one sentence");
  }
}

gateCheck(JOKE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");

// Byte-exact check, so a partial write can never pass silently.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt does not match the joke line exactly");
}
console.log(`wrote ${JOKE.length} characters to ${OUTPUT_PATH}`);
