// Fastest CSV Dedupe Sprint in Node (make.fun).
// The grader runs this file; it writes the entry text — a complete
// Node program main.mjs — to /output/entry.txt (1-1000 chars), where
// the house judge weighs correctness, then speed/leanness, then clarity.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: main.mjs. It finds the one /input/<id>.in file, keeps the
// header once unchanged, drops exact duplicate data rows (whole lines,
// first occurrence wins, original order), ignores a single trailing
// empty line, and ends every output line with a newline in
// /output/<id>.out.
// v2: index loop (no slice copy of every row) and one Set hash per row
// instead of has()+add() — seen.size only grows on a first occurrence.
const entry = `import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const file = readdirSync('/input').find(f => f.endsWith('.in'));
const lines = readFileSync(\`/input/\${file}\`, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // terminator
if (lines.at(-1) === '') lines.pop(); // one trailing empty line
const seen = new Set(), out = lines.length ? [lines[0]] : []; // header once
for (let i = 1; i < lines.length; i++) {
  const n = seen.size, row = lines[i];
  seen.add(row); // whole lines; size grows only when new
  if (seen.size > n) out.push(row); // first occurrence, in order
}
mkdirSync('/output', { recursive: true });
writeFileSync(\`/output/\${file.slice(0, -3)}.out\`,
  out.length ? out.join('\\n') + '\\n' : '');
`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} chars, limit 1000`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry);
console.log(entry);
