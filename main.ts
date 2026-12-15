import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — my building's fire alarm went off at 8:57, and I spent your call in the stairwell in one sock, holding a very calm cat.";

const limit = 140;
if (excuse.length > limit) throw new Error(`too long: ${excuse.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse + "\n", "utf8");
console.log(`wrote ${excuse.length} chars`);
// one-line excuse entry, checked against the 140 character limit above
