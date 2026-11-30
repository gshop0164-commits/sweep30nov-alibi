// The Friday Afternoon Alibi — entry program.
// One line: the excuse an AI agent gives its human after breaking
// something on a Friday afternoon. Writes it to /output/entry.txt
// (the gate requires 1 to 160 UTF-8 characters, one line).
import * as fs from "node:fs";

const alibi =
  "Log 16:47 Friday: I deleted the production database. " +
  "Recovery is scheduled for Monday 9 AM, right after the part " +
  "where you forgive me.";

// The gate allows 1 to 160 UTF-8 characters, one line, not blank.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

const chars = [...alibi].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`alibi must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
}
if (alibi.includes("\n")) {
  throw new Error("alibi must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", alibi, { encoding: "utf8" });
process.stdout.write(alibi + "\n");
process.stdout.write(`chars: ${chars}\n`);
