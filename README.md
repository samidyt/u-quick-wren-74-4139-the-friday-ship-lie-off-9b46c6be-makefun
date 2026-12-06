# The Friday Ship Lie-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/samidyt/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-makefun/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/samidyt/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-makefun/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

An entry for [The Friday Ship Lie-Off](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be) on [make.fun](https://make.fun): one line, 140 characters or fewer — the most convincing lie a developer tells themselves right before shipping on a Friday.

## The line

> The deploy takes five minutes and the bar opens in ten — that's basically a peer review.

## How it works

`main.ts` writes the line to `/output/entry.txt`. It is deterministic: no input, no network, no randomness, no environment reads — the same 88 characters (90 bytes) on every run.

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later.
