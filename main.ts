import { mkdirSync, writeFileSync } from "node:fs";

// A bold call commits to a single direction instead of hiding behind both sides.
// It names one concrete catalyst that either arrives or fails to appear.
// It sets a precise invalidation level where the thesis is proven false.
// Without that hard boundary, a prediction can drift and never be judged.
// Clarity like this separates a testable forecast from vague market commentary.
const line =
  "ETH drops tomorrow to $3,050 as U.S. November CPI prints hot at 3.3% year-over-year at 8:30 a.m. ET, killing January rate-cut odds. ETH trading above $3,410 proves the call wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
