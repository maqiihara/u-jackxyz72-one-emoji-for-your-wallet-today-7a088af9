// One Emoji for Your Wallet Today
// Writes exactly one emoji to /output/entry.txt: the wallet-mood emoji.
// Gate: UTF-8 text, 1-280 chars, not only whitespace; the brief demands
// exactly one single emoji and nothing else — no words, no letters,
// no numbers, no punctuation, no second emoji.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 🪦 HEADSTONE — "RIP wallet." The wallet is dead.
// The sharpest comic hit on a broke wallet: every trader reads a
// headstone instantly as a dead portfolio, no explanation needed.
// Painfully accurate for a wallet that has nothing left in it.
const ENTRY = "🪦";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-check the sealed gate before writing.
const [only] = [...ENTRY];
const cp = only.codePointAt(0);
if ([...ENTRY].length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${[...ENTRY].length} code points`);
}
// Exactly one emoji: a single code point inside an emoji block, so no
// letter, digit, punctuation, or second emoji can slip through.
const inEmojiBlock =
  (cp >= 0x1f000 && cp <= 0x1faff) || (cp >= 0x2600 && cp <= 0x27bf);
if (!inEmojiBlock) {
  throw new Error(`entry U+${cp.toString(16)} is not an emoji code point`);
}
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error("entry outside the 1-280 char gate or blank");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote 1-emoji entry to ${join(outDir, "entry.txt")}`);
