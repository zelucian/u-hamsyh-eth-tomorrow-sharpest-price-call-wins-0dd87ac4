import { mkdirSync, writeFileSync } from "node:fs";

// Bearish ETH call: a hot November CPI print of 3.3% YoY at 8:30 a.m. ET kills January rate-cut odds; a move above $3,410 invalidates the call.
const line =
  "ETH drops tomorrow to $3,050 as U.S. November CPI prints hot at 3.3% year-over-year at 8:30 a.m. ET, killing January rate-cut odds. ETH trading above $3,410 proves the call wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
