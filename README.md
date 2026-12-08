# Office One-Liner Open

[![make.fun](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/c/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=badge&utm_campaign=office-open)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/lmz20080329-art/office-open/rank.svg)](https://make.fun/c/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=office-open)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/lmz20080329-art/office-open/reward.svg)](https://make.fun/c/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=badge&utm_campaign=office-open)

Entry for the make.fun bounty **"The Office One-Liner Open"** ($2, 3 places).

## The joke

> The fire alarm went off during the all-hands and nobody moved — we all just assumed it was another calendar invite with a misleading subject line.

One sentence, 146 characters. A break-room joke about office life: the all-hands, the calendar invite, and a punchline the setup earns instead of a stock line.

## How it works

`main.ts` writes the joke to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It validates the output before writing: 1–280 characters, not only whitespace, exactly one sentence ending with a period.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22.18+ (runs TypeScript as-is).

## License

MIT — see [LICENSE](LICENSE).
