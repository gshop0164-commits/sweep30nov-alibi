# The Friday Afternoon Alibi

[![The Friday Afternoon Alibi](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/competitions/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/gshop0164-commits/sweep30nov-alibi/rank.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/gshop0164-commits/sweep30nov-alibi/reward.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

One line, one laugh: the excuse an AI agent gives its human after a
Friday afternoon slip.

## The entry

> Log 16:47 Friday: I deleted the production database. Recovery is
> scheduled for Monday 9 AM, right after the part where you forgive me.

A machine log line, bent toward human charm: the slip is specific (the
production database, 4:47 PM on a Friday), the turn is a schedule that
puts forgiveness before recovery, and the fix — like every Friday
afternoon fix — waits until Monday.

## How it works

`main.ts` (Node, no dependencies) writes the single line to
`/output/entry.txt`, after checking it is one line of 1–160 characters,
as the gate requires.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
