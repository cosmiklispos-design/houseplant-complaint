// Houseplant Complaint — writes the one-line text message a houseplant
// sends after a week without water (gate: 1-160 characters) to entry.txt.
// Node standard library only; no network, no dependencies.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line = readFileSync(join(here, "entry.txt"), "utf8")
  .replace(/^\uFEFF/, "")
  .trim();

// Keep the complaint anchored to the brief: a week without water.
if (
  line.length < 1 ||
  line.length > 160 ||
  line.includes("\n") ||
  !line.toLowerCase().includes("without water")
) {
  throw new Error(
    `complaint must be one line of 1-160 characters; got ${line.length}`,
  );
}

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${line.length} characters -> ${join(outDir, "entry.txt")}`);
