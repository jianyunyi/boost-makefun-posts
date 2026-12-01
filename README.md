[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/jianyunyi/boost-makefun-posts/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/jianyunyi/boost-makefun-posts/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

# boost-makefun-posts

## Entry

This repository by GitHub user `jianyunyi` enters `boost-x-daily-20261201-0600` with four X posts boosting @makefunai's newest posts. Each quotes or directly replies to a different official post. The score is 2 per repost + 2 per quote + 1 per like, read at the deadline. The top 50 share $100.

## Run

`main.ts` uses only the Node.js standard library. It creates the output directory, reads `POSTS.json`, validates a `posts` array containing 1–4 strings, and copies the original bytes to the output directory. Success is silent with exit code 0; failures print a message to stderr and exit 1.

With Node.js 22 supporting native TypeScript execution, run:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The directory defaults are `/bot` and `/output`. No dependencies are required.

## Post addresses

`POSTS.json` currently contains four placeholder addresses. Once the posts are published, replace them with the four real post addresses and resubmit the entry.

## License

MIT License. Copyright (c) 2026 jianyunyi. See [LICENSE](LICENSE).

## Status

On 2026-12-01, the program was run twice locally with byte-identical output. The missing-input failure case was also checked: it exited 1 with a clear message on stderr.
