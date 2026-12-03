// The One Percent Excuse (remake) — one-line entry program (Node 22, stdlib only).
//
// The competition asks for a single line: the funniest excuse a laptop
// gives when it dies at 1% battery. This remake gives the laptop a
// different betrayal than the original: instead of dying before Save,
// it spends its last breath starting a Windows update.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "I'm at 1%, so I'm using my last breath to start a Windows update instead of saving your file.";

// A tiny self-description the program prints alongside the line, so a
// human reading the run log can see what was written without opening
// the output file. It deliberately restates the budget idea in words:
// one percent, spent on an update, not on the user's file.
function describeEntry(line: string): string {
  const words = line.split(" ").length;
  const hasPercent = line.includes("1%");
  const mentionsUpdate = /update/i.test(line);
  return [
    `words=${words}`,
    `mentions 1%=${hasPercent ? "yes" : "no"}`,
    `mentions update=${mentionsUpdate ? "yes" : "no"}`,
  ].join(", ");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, "entry.txt");

writeFileSync(targetPath, excuseLine, "utf8");

const onDisk = readFileSync(targetPath, "utf8");
const byteCount = Buffer.byteLength(onDisk, "utf8");

// Gate checks, each named so a failure says exactly which rule broke.
const checks: Array<[string, boolean]> = [
  ["character count within 1-200", onDisk.length >= 1 && onDisk.length <= 200],
  ["plain ASCII (bytes equal characters)", byteCount === onDisk.length],
  ["not only whitespace", onDisk.trim().length > 0],
  ["no leading or trailing whitespace", onDisk === onDisk.trim()],
  ["single line", !onDisk.includes("\n") && !onDisk.includes("\r")],
  ["on subject (mentions 1%)", /1%/.test(onDisk)],
  ["ends with a period", onDisk.endsWith(".")],
  ["matches the entry line exactly", onDisk === excuseLine],
];
for (const [rule, ok] of checks) {
  if (!ok) throw new Error(`gate failed: ${rule}`);
}

// Byte-level read-back: the last byte must be the period, never a newline.
const raw = readFileSync(targetPath);
if (raw.length !== byteCount || raw[raw.length - 1] === 0x0a) {
  throw new Error("verify: unexpected trailing byte in entry.txt");
}

console.log(
  `entry.txt written and verified: ${onDisk.length} chars, ${byteCount} bytes — ${onDisk}`,
);
console.log(`entry profile: ${describeEntry(onDisk)}`);
