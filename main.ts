import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cat = "Miso, my one-eared tabby";
const ritual = "still suckles only the left cuff of the blue fleece I wore when I adopted him";
const consequence = "he bites anyone who tries to wash it";
const entry = `${cat}, ${ritual}; ${consequence}.`;

if (!entry.trim() || entry.includes("\n") || Buffer.byteLength(entry, "utf8") > 200) {
  throw new Error("entry must be one non-empty UTF-8 line of at most 200 bytes");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
