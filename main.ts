// Adulthood, Reviewed in One Sentence — make.fun entry
//
// The whole entry is a single one-sentence review of being an adult.
// This script's only job is to place that sentence into entry.txt,
// byte for byte, with no trailing newline attached.
// Nobody clicked "subscribe" — the invoice simply started arriving.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Would not recommend: the free trial ends at eighteen and then you pay rent forever.";

function emitReview(): void {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), REVIEW, "utf8");
}

emitReview();
