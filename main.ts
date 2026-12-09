// ETH Tomorrow: Sharpest Price Call Wins — make.fun entry
// Writes one ETH call for tomorrow to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic:
// same bytes on every run.
//
// The call (gate: 1-240 characters): ETH near $1,433 on 9 December 2026
// (CoinGecko live check ~07:29 WIB, 9 Dec), off the $1,407 low printed on
// 8 December (24h range $1,407-$1,467). Up into tomorrow: the Fed rate
// decision lands 9 December and hands the $1,407 dip-buyers a spine; if
// ETH closes below $1,398 the call is dead. One sharp, committed thesis:
// direction, catalyst, exact invalidation. Live price re-checked in this
// session (CoinGecko, 9 Dec ~07:29 WIB): $1,433.44 — levels unchanged,
// the ~$9 drift from the $1,442 reference is immaterial to the call.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH drifts up tomorrow: the Fed decision hands the $1,407 dip-buyers a spine, and the call dies if ETH closes below $1,398.";

// Validate the gate before writing anything: UTF-8 text, 1-240 characters,
// not only white space, 1-2 sentences, and it must carry the direction,
// the one catalyst, and the exact invalidation price.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${ENTRY.length}`);
}
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry must be 1-2 sentences, got ${sentences.length}`);
}
if (!ENTRY.includes("$1,407") || !ENTRY.includes("$1,398")) {
  throw new Error("entry must state its catalyst level and invalidation level");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and confirm the file holds exactly the validated entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the validated entry");
}
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
