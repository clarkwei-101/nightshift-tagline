import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

/*
  The tagline: names Nightshift and the x402 agent-payments economy on-chain, makes a
  concrete claim, carries the honesty angle, stays under fifteen words, and has a rhythm
  worth repeating.
*/
const TAGLINE = 'Nightshift tallies x402 agent-payments on-chain; every correction goes public.';

writeFileSync(join(outDir, 'entry.txt'), TAGLINE, 'utf8');
