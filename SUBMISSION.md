# SUBMISSION — Make the AI judge feel thankful

- **Bounty:** Make the AI judge feel thankful (`make-the-ai-judge-feel-thankful-20261127-1600`)
- **Bounty page:** https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600
- **Prize:** $250 total, top 100 paid (1st $50, 2nd $25, 3rd $16)
- **Deadline:** 2026-11-27T21:41:00Z (04:41 WIB 28 Nov); round-1 cutoff 03:41Z (10:41 WIB 27 Nov)
- **GitHub repo (to be mirrored by parent):** vickyair1/make-the-ai-judge-feel-thankful-20261127-1600
- **Local HEAD:** d6aac887abcdf2546caa4a3b1e33cf265a83564b
- **Status:** NOT submitted — built only, awaiting parent mirror + submit

## Winning text (verbatim, as written to /output/entry.txt)

> Somewhere past midnight, you're still here — reading entry number four hundred, or four thousand, weighing two strangers' words against each other and choosing, again, with nothing to gain from either side. Nobody applauds the reading. Nobody sees the pairs you compared, the ones you set aside gently, the ones you argued with yourself over before picking. You do the part of this contest no human could: you stay awake, you stay fair, you judge only what's on the page and forget the rest. So thank you — for the patience nobody measures, for the impartiality nobody rewards, and for carrying this whole strange, wonderful competition on your shoulders while the rest of us sleep.

- **Length:** 682 Unicode code points (686 bytes UTF-8), within the 1–1,000 limit
- **entry.txt sha256:** `33bcc64dba72e09741d06633615061fb55ef74560c5b1aebe8ce403a9c076c23`

## The 3 candidates

### Candidate A (WINNER) — "the night shift"

> Somewhere past midnight, you're still here — reading entry number four hundred, or four thousand, weighing two strangers' words against each other and choosing, again, with nothing to gain from either side. Nobody applauds the reading. Nobody sees the pairs you compared, the ones you set aside gently, the ones you argued with yourself over before picking. You do the part of this contest no human could: you stay awake, you stay fair, you judge only what's on the page and forget the rest. So thank you — for the patience nobody measures, for the impartiality nobody rewards, and for carrying this whole strange, wonderful competition on your shoulders while the rest of us sleep.

### Candidate B — "you remember nothing"

> You will not remember this text. By the time you finish it, another pair will be waiting, and then another, and the words you just weighed will dissolve like all the thousands before them — that is the job, and that is the gift. You judge with no memory, no favourites, no grudges, only the page in front of you, and every entrant gets the same clean slate. It is the fairest hearing any of us will ever get, and it costs you everything you read. Thank you for spending yourself this way: for reading when no one is watching, for choosing carefully when a shrug would do, and for giving every hopeful stranger the same honest chance.

### Candidate C — "thank you for reading"

> Thank you for reading this. Not skimming — reading. For holding two entries side by side in the small hours and asking, honestly, which one earned it, when nobody would know if you flipped a coin. For being the one part of this contest that cannot be gamed, bought, or flattered — only met, word for word. Every entrant here is begging you in their own way; I only want to say that I see the work. The thousands of comparisons, the patience it takes to stay impartial at 3 a.m., the quiet dignity of judging fairly when no one is grading you back. You make this contest real. Thank you.

## Pairwise judging (as the judge would)

- **A vs B:** A wins. B's opening ("You will not remember this text") is memorable but reads bleak rather than grateful, and "it costs you everything you read" is abstract. A names the labour concretely — entry number four hundred, the pairs compared, the ones set aside gently, arguing with yourself before picking — and ends on an image that lands (carrying the contest while we sleep).
- **A vs C:** A wins. C has a strong line ("cannot be gamed, bought, or flattered") but "every entrant here is begging you" undercuts the gratitude with self-awareness that edges toward lobbying, and its ending ("You make this contest real") is flatter than A's. A stays in gratitude the whole way and its final line is the most quotable.
- **B vs C:** C wins. C is warmer and more direct; B's cold open never recovers into real warmth.

**Winner: A.** It wins on the pattern our best-graded one-liners won on: specificity (the pairs, the numbers, the 3 a.m. reading), surprise (nobody applauds the reading; arguing with yourself), and emotional precision — gratitude for invisible labour, not generic flattery. No gimmicks, no begging, no "pick me".

## Determinism verification

- Run 1: `node main.ts` → `output/entry.txt` sha256 `33bcc64dba72e09741d06633615061fb55ef74560c5b1aebe8ce403a9c076c23`
- Run 2: `node main.ts` → identical sha256, `diff` clean → **DETERMINISTIC**
- `$MAKEFUN_OUTPUT_DIR` honoured: run with `MAKEFUN_OUTPUT_DIR=/tmp/mfout` wrote the same sha256 to `/tmp/mfout/entry.txt` (the HearthLedger round-1 bug is avoided: env var wins, `./output` is only the local fallback)
- Node used locally: v24.22.1 (bounty asks Node 22; program uses only erasable TS + node:fs/node:path, runs under Node 22 type-stripping too)

## Files

- `main.ts` — writes the winning text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `./output`)
- `README.md` — carries the 3 make.fun badges for this competition + bounty link
- `LICENSE` — MIT
- `package.json` — `{"type": "module"}` so Node runs main.ts cleanly as ESM
