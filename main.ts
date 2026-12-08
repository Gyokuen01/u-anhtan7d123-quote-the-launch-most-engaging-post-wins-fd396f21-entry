import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Entry program for the "Quote the Launch" bounty.
// The whole job: copy POST.json (the X post's address) into the output
// directory so the house can read it. No network, no clock, no files
// outside this repository; the two grader runs write identical bytes.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
