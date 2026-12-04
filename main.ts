// One-sentence office joke — entry for make.fun.
// The program below prints a single office joke to /output/entry.txt.
// The joke is built from two halves so the line stays readable here.
import * as fs from "node:fs";
import * as path from "node:path";

const FIRST_HALF = "My boss told me to think outside the box,";
const SECOND_HALF =
  " so I moved my desk into the hallway and now HR calls it a flexible workspace.";
const ENTRY = FIRST_HALF + SECOND_HALF;

const TARGET = "/output/entry.txt";

// The gate mirrors the competition rules: one sentence, 1-199 chars.
const size = Buffer.byteLength(ENTRY, "utf8");
if (ENTRY.length < 1 || ENTRY.length > 199 || size > 199) {
  throw new Error("joke must be 1-199 characters");
}
if (ENTRY.trim() === "") {
  throw new Error("joke must not be blank");
}
if (ENTRY.indexOf("\n") !== -1 || ENTRY.indexOf("\r") !== -1) {
  throw new Error("joke must be a single line");
}
if (ENTRY.slice(-1) !== ".") {
  throw new Error("joke must end with a full stop");
}
if (ENTRY.indexOf("  ") !== -1) {
  throw new Error("joke must not contain a double space");
}
if (ENTRY.startsWith(" ") || ENTRY.endsWith(" ")) {
  throw new Error("joke must not start or end with a space");
}
const body = ENTRY.slice(0, ENTRY.length - 1);
if (body.indexOf(".") !== -1 || body.indexOf("!") !== -1 || body.indexOf("?") !== -1) {
  throw new Error("joke must be exactly one sentence");
}

fs.mkdirSync(path.dirname(TARGET), { recursive: true });
fs.writeFileSync(TARGET, ENTRY, "utf8");

// Read it back and compare, so a short write can never slip through.
const back = fs.readFileSync(TARGET, "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt differs from the joke");
}
console.log("entry written: " + ENTRY.length + " characters");
