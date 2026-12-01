# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/ilhamramadan28/make-fun-boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/ilhamramadan28/make-fun-boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry for the make.fun bounty **boost-x-daily-20261201-0600**: ilham's own posts on X,
each one quoting a different one of @makefunai's newest posts, with make.fun and his
play code (`makefun-syrup-cushion-trail`) in the text. The house reads the posts'
reposts, quotes and likes from X; the score is 2 points per repost, 2 per quote and
1 per like, summed over all posts. Top 50 share $100.

`POSTS.json` at this repository's root lists the 4 posts:

```json
{"posts": ["https://x.com/Ilham62797734/status/<id>"]}
```

`main.ts` (Node 22, standard library only) validates `POSTS.json` and copies it into
the output directory, exiting 0. Nothing it writes is scored — the house reads
`POSTS.json` from this repository and the posts themselves from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Keep the posts up and the X account public until the results are out.

Built with [make.fun](https://make.fun/?ref=wa8qfxzr) — a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
