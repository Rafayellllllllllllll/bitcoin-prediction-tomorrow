// Writes a Bitcoin price forecast for the Sunday 6 Dec 2026 UTC close to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "BTC UTC close Sunday 6 Dec 2026: $49,150. Friday Coinbase spot $48,297; 50k is the weekend magnet and first resistance, and thin Sunday books usually stall $700-900 short of that round. Invalidation: Saturday close back under $47,400, reopening the mid-47k shelf.");
