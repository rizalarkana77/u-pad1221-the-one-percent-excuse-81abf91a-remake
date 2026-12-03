# The One Percent Excuse (Remake)

[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/rizalarkana77/u-pad1221-the-one-percent-excuse-81abf91a-remake/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/rizalarkana77/u-pad1221-the-one-percent-excuse-81abf91a-remake/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

Remake entry for the [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) competition on make.fun.

## The line

> I'm at 1%, so I'm using my last breath to start a Windows update instead of saving your file.

One line, 93 characters, no setup, no stage direction.

## Why this line

The original entry spent its last percent dying right before Save — a
timing joke. This remake changes the betrayal. The laptop does not just
die; it uses its final breath to start a Windows update, the one thing
every user has begged their machine not to do at the worst moment.

That gives the excuse a voice and a choice: the battery was not empty,
it was spent — on an update, not on your file. The pain is universal,
the setup is zero, and the punchline lands in a single beat.

There is a second layer, too: an update is the one betrayal the user
cannot argue with. A dead battery is physics, but a forced restart is
a decision, and the laptop makes it with its very last breath. That is
why the line says "my last breath" instead of "my last percent" twice —
the percent is the budget, the breath is the drama.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 93 bytes
```

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then runs named gate checks — 1–200
characters, plain ASCII, single line, not only whitespace, no trailing
newline, on-subject — and reads the file back at the byte level to
confirm it matches the entry exactly.

## License

MIT — see [LICENSE](LICENSE).
