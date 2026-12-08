// makefun anchor 5e3f367275a6100a9f360ae78b79122c61b630e3 round 34636971
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "A seven-day check-in streak mints a limited badge that only stays earned while the streak stays alive, so every daily visit protects the badge and every missed day visibly breaks it.";

// The gate only accepts 1–240 characters of non-whitespace UTF-8 text,
// so fail loudly instead of writing an entry the scorer would refuse.
if (sentence.length < 1 || sentence.length > 240 || !sentence.trim()) {
  throw new Error(`entry must be 1-240 chars, got ${sentence.length}`);
}
if ((sentence.match(/\./g) ?? []).length !== 1 || !sentence.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
console.log(`wrote entry.txt (${sentence.length} chars) to ${outDir}`);
