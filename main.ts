// IBIT Custody Call 2027 — one-line BTC + AI agents forecast.
// Writes the entry line to /output/entry.txt and checks the 200-char gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I expect IBIT to hold 1M+ BTC by 31 Dec 2027, up from 712k today, because agents buy custody-free exposure via broker APIs instead of self-custody keys. Wrong if IBIT holds under 1M BTC that day.";

const GATE_MAX = 200;
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function checkLine(line: string): string[] {
  const problems: string[] = [];
  if (line.length === 0) problems.push("empty line");
  if (line.trim() !== line) problems.push("leading or trailing whitespace");
  if (line.length > GATE_MAX) problems.push(`too long: ${line.length} > ${GATE_MAX}`);
  return problems;
}

function checkShape(line: string): string[] {
  const problems: string[] = [];
  if (/[\r\n\t]/.test(line)) problems.push("must be exactly one line");
  if (/  /.test(line)) problems.push("double space found");
  return problems;
}

function verifyWritten(path: string, expected: string): boolean {
  const back = readFileSync(path, "utf8");
  const ok = back === expected;
  console.log(`read-back matches: ${ok}`);
  if (!ok) {
    console.error(`read-back mismatch: got ${back.length} chars, expected ${expected.length}`);
  }
  return ok;
}

mkdirSync(OUT_DIR, { recursive: true });
const problems = [...checkLine(ENTRY), ...checkShape(ENTRY)];
if (problems.length > 0) {
  console.error(`entry rejected: ${problems.join("; ")}`);
  process.exit(1);
}
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${OUT_FILE}: ${ENTRY.length} characters`);
if (!verifyWritten(OUT_FILE, ENTRY)) process.exit(1);
