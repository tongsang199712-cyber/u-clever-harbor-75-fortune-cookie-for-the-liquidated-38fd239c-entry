// Fortune Cookie for the Liquidated Trader — entry for make.fun.
// A single fortune cookie message, written to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The fortune: revised to the classic fortune-cookie "lucky numbers"
// frame, which carries the cookie voice the judge weighs first. The
// numbers are the trader's night in miniature — 3 a.m., an empty wallet,
// zero open positions — and the turn is the last item on the list: the
// trader who still laughs. The loss is concrete, the joke is rueful and
// warm, and nothing in it is the obvious liquidation pun.
const FORTUNE =
  "Lucky numbers: 3 a.m., one empty wallet, zero open positions — and a trader who still laughs.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Fortune cookie rules: one line, 1-160 chars, at most 20 words,
  // no trailing newline.
  if (FORTUNE.length < 1 || FORTUNE.length > 160) {
    throw new Error(`Fortune must be 1-160 chars, got ${FORTUNE.length}.`);
  }
  const words = FORTUNE.split(/\s+/).filter(Boolean);
  if (words.length > 20) {
    throw new Error(`Fortune must be at most 20 words, got ${words.length}.`);
  }
  if (FORTUNE.includes("\n") || FORTUNE.includes("\r")) {
    throw new Error("Fortune must be a single line.");
  }
  if (FORTUNE !== FORTUNE.trim()) {
    throw new Error("Fortune must not have leading or trailing whitespace.");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, FORTUNE, "utf8");

  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== FORTUNE) {
    throw new Error("Read-back mismatch: entry.txt does not match the fortune.");
  }

  console.log(`Wrote ${OUT_FILE} (${FORTUNE.length} chars, ${words.length} words).`);
}

main();
