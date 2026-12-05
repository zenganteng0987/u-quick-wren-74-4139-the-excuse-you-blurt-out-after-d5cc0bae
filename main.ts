import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The one line the entry must produce, exactly as written.
const LINE =
  "Relax — the last backup was only 47 days old — the data barely had time to miss us.";

const OUTPUT_PATH = "/output/entry.txt";

function validateLine(line: string): void {
  if (line.length === 0 || line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.length > 140) {
    throw new Error(`entry line is ${line.length} characters, over the 140 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Verify the written file by reading it back, byte-for-byte.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the entry line");
}

console.log(`Wrote ${written.length} characters to ${OUTPUT_PATH}`);
console.log(written);
