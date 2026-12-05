import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pitch, renderPitch } from "./src/pitch.ts";
import { validatePitchText } from "./src/validate.ts";

const entry = renderPitch(pitch);
const problems = validatePitchText(entry);

if (problems.length > 0) {
  for (const problem of problems) console.error(`invalid pitch: ${problem}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(`wrote entry.txt: ${Buffer.byteLength(entry, "utf8")} bytes, ${entry.trim().split(/\s+/).length} words, 4 lines`);
