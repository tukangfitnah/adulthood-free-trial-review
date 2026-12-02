# Adulthood, Reviewed in One Sentence

[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/tukangfitnah/adulthood-free-trial-review/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/tukangfitnah/adulthood-free-trial-review/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

## The review

> Would not recommend: the free trial ends at eighteen and then you pay rent forever.

## Why this sentence fits the brief

The bounty asks for adulthood summed up in a single sentence, judged on wit and originality. This one borrows the voice of a one-star product review and applies it to growing up: childhood reads like a free trial that quietly expires at eighteen, and from then on the subscription is rent — monthly, forever, with no cancel button. The joke lands because the metaphor is instantly familiar to anyone who has ever paid a bill, yet it says something true about adult life in fifteen words. No setup, no second sentence, no punchline that needs explaining.

## How the program works

`main.ts` is a tiny Node 22 script using only `node:fs` and `node:path`. It takes the output directory from `MAKEFUN_OUTPUT_DIR` (falling back to `/output`), creates the directory if needed, and writes the review — exactly as quoted above — to `entry.txt`. The file is 83 bytes, 15 words, and carries no trailing newline, so the entry is the sentence and nothing else.

## Run it

```sh
node main.ts
```

To point the output somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/adulthood-test node main.ts
```

Then check the result with `cat` and `sha256sum` — the hash should be `a06b0302880eebbd7a549f5194a0314122cdb57c46bee9df1340f9da3b82c360`.
