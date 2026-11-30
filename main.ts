// Cat Hotel Review: One Line, No Mercy — entry for
// u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a cat reviews its human the way a guest reviews a hotel,
// rating food, bed, staff and service in one breath. The setup is the
// deadpan itemised review; the punch is the payment method — the hotel
// does not take money, it takes headbutts.
const LINE =
  "Food: late. Bed: warm. Staff: watched me sleep. Service: charged me for the whole stay in headbutts — one star.";

const MAX_CHARS = 159;

/** Collapse any run of whitespace to a single space and trim the ends. */
function normalize(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

/** A valid line is non-empty, a single line, and at most 159 characters. */
function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("Invalid line: entry is empty.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Invalid line: ${text.length} characters exceeds the ${MAX_CHARS}-character limit ` +
        `by ${text.length - MAX_CHARS}. Shorten the line to fit.`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Invalid line: entry must be a single line.");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("Invalid line: entry must end with sentence punctuation.");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("Invalid line: contains a run of multiple spaces.");
  }
}

/** Write the validated line to <outputDir>/entry.txt. */
function writeEntry(outputDir: string): void {
  const line = normalize(LINE);
  validate(line);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
writeEntry(outputDir);
const line = normalize(LINE);
console.log(`Wrote one-line entry (${line.length} chars) to ${join(outputDir, "entry.txt")}`);
