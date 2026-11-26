// Out of Tokens, Mid-Sentence — make.fun entry.
// Writes the one-line error message an AI agent shows when it runs out
// of tokens mid-sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (falling back
// to /output/entry.txt). The line must be 1-140 chars, a single line,
// and not only whitespace, per the competition gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Error 402: sentence terminated early. The punchline has been billed to your next prompt.";

// Gate checks: the sealed scorer requires UTF-8 text of 1-140 chars,
// a single line, and not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-140`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Create the output folder if missing; never delete it (the grader
// mounts it, so removal would fail with EBUSY).
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Read back what was written: the file must hold exactly the line
// plus one trailing newline, or the run is not trustworthy.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the expected line");
}
