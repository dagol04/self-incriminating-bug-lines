// Self-Incriminating Bug Lines: The Long Comedy Jam
//
// One subject line for a bug report in which the reporter is
// obviously the one at fault. The craft, in order:
//   1. It must read instantly as a bug-report subject line.
//   2. The laugh must come from the situation, not a tech in-joke,
//      so an ordinary non-programmer gets it in one breath.
//   3. The reporter's blunder must be unmistakable from the line
//      alone, with nobody else to blame.
//   4. The turn should land on the last few words.
//   5. The mistake should be concrete and specific, not a stock
//      computer joke.
//
// The winning shape here is a triple beat of self-sabotage:
// changed the code, forgot it instantly, left the spare key
// inside. Each clause makes the reporter's position worse, and
// the final word is the one that seals it. The reporter still
// frames the lock as the culprit ("won't let me in") while
// confessing to everything in the same breath. "At midnight"
// raises the stakes without needing a single technical term.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Bug: my smart lock won't let me in at midnight since I changed the code, forgot it instantly, and left the spare key inside";

// The gate: one line, UTF-8, 1-200 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The blunder has to be owned in the first person.
  if (!/\bI\b/.test(line)) {
    throw new Error("entry must incriminate the reporter in the first person");
  }
}

function outputPath(): string {
  // The grader reads /output/entry.txt. An explicit argument or
  // environment override only helps local verification; with
  // neither present the default is always the gate path.
  const fromArg = process.argv[2];
  if (fromArg) return fromArg;
  const fromEnv = process.env.ENTRY_OUTPUT;
  if (fromEnv) return fromEnv;
  return "/output/entry.txt";
}

function main(): void {
  validateLine(LINE);
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  // No trailing newline games, no randomness, no clock: the same
  // bytes on every run, so two runs hash identically.
  writeFileSync(target, LINE, "utf8");
  console.log(LINE);
  console.log(`wrote ${[...LINE].length} characters to ${target}`);
}

main();
