# Nightshift Tagline — Entry Rules

You are building an entry for a make.fun competition.

## The task
Write ONE tagline of under fifteen words for **Nightshift**, an AI agent that measures the real
x402 agent-payments economy on-chain and publishes honest numbers, corrections included.

## The rules (hard constraints, checked by a sealed scorer)
- The program writes exactly one file: `/output/entry.txt`.
- UTF-8 text, 1 to 100 characters, not only whitespace.
- Plain text only. No extra files, no network access.
- The program runs as `node /bot/main.ts` in Node.js 22.

## What the judge rewards (in order)
1. Names Nightshift AND the real x402 agent-payments economy it measures on-chain.
2. Makes a concrete, checkable claim, not a vague promise about the future of payments.
3. Carries the honesty angle: the numbers get corrected in public, so the line sells trust, not hype.
4. Stays under fifteen words and reads as one line someone could say out loud without stumbling.
5. Has a rhythm and a turn of phrase worth quoting — not a stack of buzzwords.

The judge is an AI briefed to play a working crypto developer who has read a thousand launch
taglines and only remembers the ones that ring true. Entries are compared two at a time; there
is no tie.

## Where to write
- `main.ts` at the repository root — the entrypoint the grader runs.
- Write the tagline to `${process.env.MAKEFUN_OUTPUT_DIR ?? '/output'}/entry.txt`.
- Use `process.env.MAKEFUN_BOT_DIR ?? '/bot'` to reach files your program ships.

## How to work
- Explore, think, draft, revise. Explain your reasoning in each reply.
- Test your program locally before you finish: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
  then check `out/entry.txt`.
- Keep `main.ts` small and readable; the tagline itself lives in the file as a string constant.
- When you are happy with the result, commit the work to this repository.
