# Build report — washing-machine one-liner

Bounty: `u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3`
("The Funniest Thing Your Washing Machine Would Say", $2 winner-take-all, blind 3 rounds)

## Entry

`main.ts` (Node, entrypoint at entry root, run as plain `node main.ts`) writes one
first-person line to `/output/entry.txt` and creates `/output` if missing.

**Final line (102 chars):**

> Last night I walked four feet toward the door. At this rate, Friday's load gets washed in the hallway.

## Concept

THE MIGRATING MACHINE (Engine 15): the washer walks across the floor on an
unbalanced load and deadpans that the next load gets washed wherever it ends up.
Machine-only angle, concrete detail + surprise twist, laugh lands in the first
clause, deadpan voice held to the last word.

## Verification (builder + parent, run locally)

- Two runs byte-identical: `md5 fe41c23bc5c348b3d0578fcbff0880aa` (revised line),
  output `/output/entry.txt` 102 bytes, single line, no trailing newline, ASCII, UTF-8.
- Gate checks (RULES.txt / competition.yaml): 102 chars within 1–280, non-whitespace,
  single line. No network, no file reads, no secrets, no external code.
- Original line v1 (128 chars) was revised once under Engine 18 per the independent
  critic's precisely specified revision (ENGINE16-CRITIC.md): sentence 2 replaced,
  sentence 1 kept word-for-word. No other revision under the one-revision cap.

## Pipeline

- Engine 14: CONDITIONAL GO (lottery ticket, not a Top-10 campaign) — ENGINE14-RESEARCH.md
- Engine 15: creative brief — ENGINE15-BRIEF.md
- Engine 16: independent critic, Creative Gate PASS (marginal → solid after revision) — ENGINE16-CRITIC.md
- Engine 18: one revision applied + re-verified (this file, parent-verified md5 above)
