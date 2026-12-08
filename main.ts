// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, specific prediction for crypto and AI in 2027
// to /output/entry.txt. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "In 2027, an autonomous AI agent will hold more crypto than any human wallet on Earth, having earned it all itself and paying its own compute bills on-chain.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PREDICTION + "\n", "utf8");
