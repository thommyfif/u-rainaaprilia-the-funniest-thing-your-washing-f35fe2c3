// The Funniest Thing Your Washing Machine Would Say (Node 22, stdlib only):
// writes a single line, 1 to 280 characters, to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  'You call it a quick wash. I call it 47 minutes of your lies, and I keep the receipts in the lint filter.';
// Gate: 1 to 280 characters — verified: 104 characters, 104 bytes.
// Why this line: the default appliance joke is a spin-cycle pun; this one
// gives the machine a memory and a filing system, so the "quick wash"
// is caught by its own witness — the lint filter keeps receipts.

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, LINE);
