import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review = "One star. The stars are free, but the city lights ate them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
