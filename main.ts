import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 09:47 on 3 March 2027, Bitcoin passes $1,000,000 and the gold bars in Fort Knox are weighed again and found to be chocolate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
