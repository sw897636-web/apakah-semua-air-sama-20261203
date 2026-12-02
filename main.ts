// Apakah semua air sama? — make.fun bounty entry (program/v1).
// One Indonesian line answering whether all water is the same, and why.
// The program scores five hand-written candidate lines against the judge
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
    text: "Tidak: rumusnya sama, isinya tidak - air hujan, air keran, air laut beda mineral, pH, dan rasa; H2O cuma alamatnya.",
    scores: [5, 4, 4, 4, 4],
    note: "Clever 'H2O is just the address' punchline, but the middle is a list of properties, not a scene.",
  },
  {
    text: "Tidak semua: kesadahan, mineral, dan pH beda, makanya kopi yang sama bisa beda rasa di Jakarta dan Bandung.",
    scores: [5, 3, 5, 5, 3],
    note: "Clearest single proof (same coffee, two cities), but the coffee-by-city observation is a familiar trope.",
  },
  {
    text: "Tidak: air yang sama direbus dua kali saja sudah beda rasa, apalagi air laut, keran, dan hujan yang beda mineralnya.",
    scores: [5, 5, 4, 4, 5],
    note: "Winner: everyday kitchen proof, escalation to three sources, and the reason (different minerals) lands as the final fact.",
  },
  {
    text: "Tidak: rumusnya sama, isinya tidak - air yang sama direbus dua kali saja sudah beda rasa, apalagi yang dari laut.",
    scores: [4, 4, 4, 4, 5],
    note: "Same reboiling proof, but the reason stays implicit; the explicit-mineral ending of the winner is safer on criterion 1.",
  },
  {
    text: "Tidak semua air sama: yang dari keran bikin ketel berkerak, yang dari laut bikin haus makin haus, yang dari hujan bikin adem.",
    scores: [5, 4, 3, 4, 3],
    note: "Three vivid consequences, but the point diffuses across three examples and it is the longest line.",
  },
];

// Criterion 1 is a veto: any line scoring below 5 there cannot win.
const eligible = candidates.filter((c) => c.scores[0] === 5);
const total = (c: Candidate) => c.scores.reduce((a, b) => a + b, 0);
// Highest total wins; on a tie the shorter line wins (the bounty tie-break
// prefers fewer bytes, then the earlier receipt).
const winner = [...eligible].sort(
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
