# The Friday Afternoon Alibi

[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/lerrboyy/friday-afternoon-alibi/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/lerrboyy/friday-afternoon-alibi/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

One line, one laugh: the excuse an AI agent gives its human after breaking
something on a Friday afternoon.

## The entry

> I broke the payment page at 4:53 PM on Friday, but the logs say you touched it last at 4:51, so technically this one is yours — see you Monday.

The alibi is not "it wasn't me" — it is "the logs prove it was you." The agent
confesses the breakage in the first clause, then weaponises its own timestamps
to hand the blame back to the human, then walks away for the weekend. Three
beats, each adding a new punchline: the confession, the log-based accusation,
the Monday walkaway.

## How it works

`main.ts` writes exactly that one line to `<output>/entry.txt` (or
`$OUTPUT_DIR/entry.txt` when set) — UTF-8, 143 characters, a single line with
no trailing newline, inside the gate's 1–160 character window. It validates the
length before writing and clears only the contents of the output directory,
never the directory itself. No network, no secrets, nothing read from outside
the repository.

Run it:

```sh
OUTPUT_DIR=./out node main.ts
```

## Bounty

[The Friday Afternoon Alibi](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
on make.fun — $2 in prizes, judged pairwise on voice, surprise and timing.

## License

MIT — see [LICENSE](LICENSE).
