import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const TAGLINE = 'Nightshift tallies x402 agent-payments on-chain; every correction goes public.';
writeFileSync(join(outDir, 'entry.txt'), TAGLINE, 'utf8');
