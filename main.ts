// Apakah semua air sama? — make.fun bounty entry (program/v1).
// One Indonesian line answering whether all water is the same, and why.
// The program scores four hand-written candidate lines against the judge
// brief's five criteria, in order (1. on-subject + reason, 2. wit,
// 3. sharpness, 4. clarity, 5. originality), then writes the winner to
// /output/entry.txt. Deterministic: no randomness, no network, no model calls.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores per criterion, in the judge brief's order, 0-5 each.
  scores: [number, number, number, number, number];
  note: string;
};

const candidates: Candidate[] = [
  {
    text: "Tidak semua: H2O itu kuahnya, mineral itu bumbunya - laut asin, keran berkapur, hujan nyaris tawar.",
    scores: [5, 4, 5, 5, 4],
    note: "Winner: kitchen metaphor (broth/seasoning) with three crisp, concrete contrasts; the reason is the seasoning itself.",
  },
  {
    text: "Tidak: H2O cuma alamatnya; yang bikin beda rasa adalah apa yang ikut numpang di dalamnya.",
    scores: [5, 4, 4, 5, 4],
    note: "Shortest line (89 chars) and a witty hitchhiker image, but the point stays abstract — no concrete example to bite on.",
  },
  {
    text: "Tidak: tiap gelas air membawa mineral tanah tempat ia lahir - laut asin, keran berkapur, hujan nyaris kosong.",
    scores: [5, 3, 4, 4, 4],
    note: "Poetic and fresh, but 'tempat ia lahir' reads slower on first pass and the wit lands softer than the broth metaphor.",
  },
  {
    text: "Tidak: rumusnya satu, isinya beda - laut asin, keran berkapur, hujan nyaris kosong; H2O cuma nama mereknya.",
    scores: [5, 4, 4, 5, 4],
    note: "Good brand-name punchline, but the middle repeats the same three examples as the winner without the kitchen frame.",
  },
];

// Criterion 1 is a veto: any line scoring below 5 there cannot win.
// Fallback: if nothing scores 5 on criterion 1, rank the whole list
// instead of crashing — a strict === 5 gate with no fallback is brittle.
const eligible = candidates.filter((c) => c.scores[0] === 5);
const pool = eligible.length > 0 ? eligible : candidates;
const total = (c: Candidate) => c.scores.reduce((a, b) => a + b, 0);
// Highest total wins; on a tie the shorter line wins (the bounty tie-break
// prefers fewer bytes, then the earlier receipt).
const winner = [...pool].sort(
  (a, b) => total(b) - total(a) || a.text.length - b.text.length,
)[0];

const line = winner.text;
if (line.length < 1 || line.length > 140) throw new Error("line outside 1-140 chars");
if (line.includes("\n")) throw new Error("line must be a single line");
// Indonesian uses Latin letters only, so the line must stay pure ASCII:
// that keeps the character count and the byte count identical, which is
// what the bounty tie-break (fewer bytes wins) measures.
if (/[^\x00-\x7F]/.test(line)) throw new Error("line must be pure ASCII");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
console.log(line);
