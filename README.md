# Funniest Late Excuse: One Sentence, Judged

[![make.fun bounty](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/emasinves0-commits/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/emasinves0-commits/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

A make.fun bounty entry: one sentence, one excuse for arriving late to a meeting.

## How it works

`main.ts` writes the excuse to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`
(falling back to an `out/` folder beside the script when the variable is unset).
The excuse is a single sentence of 195 characters: the meeting invite listed
the speaker nine times, he declined eight of himself, and the ninth arrived
early, took his seat, presented his slides, and adjourned the meeting before
he got there.

## Run

```sh
node main.ts
```

Node 22.18 or later runs the TypeScript directly.
