import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Soup isn't a meal — it's a hot drink with obstacles, and the bread is doing the actual feeding.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
