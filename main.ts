import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Dear Boss: I rang at 7:00 sharp, but his bed counteroffered warmth, silence, and no meetings — he accepted. — His 7:00 alarm";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote entry.txt (${entry.length} characters) to ${outputDir}`);
