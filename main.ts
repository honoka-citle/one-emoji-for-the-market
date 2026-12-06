// One Emoji for the Market Today — limit: 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One emoji. No words required.
const pick = "🎢";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pick, "utf8");
