import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry \u2014 my building's fire alarm went off at 8:57, and I spent your call in the stairwell in one sock, holding a very calm cat.";

// Fail loudly instead of handing in a line the gate would score invalid.
if (entry.length === 0 || entry.length > 140) {
  console.error(`entry is ${entry.length} characters; it must be between 1 and 140`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, entry + "\n", "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== entry + "\n") {
  console.error(`entry.txt does not match the entry: ${JSON.stringify(written)}`);
  process.exit(1);
}
console.log(`entry.txt written: ${entry.length} characters`);
