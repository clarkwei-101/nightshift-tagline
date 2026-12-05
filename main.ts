import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const TAGLINE = 'Nightshift counts every x402 payment on-chain, corrects its own numbers in public.';
writeFileSync(join(outDir, 'entry.txt'), TAGLINE, 'utf8');
