# makefun-x-reposts-02 — 7 quote posts by @RenAmaki3

[![Rank](https://make.fun/badge/makefun-x-reposts-02/Mpusoyen/makefun-makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Reward](https://make.fun/badge/makefun-x-reposts-02/Mpusoyen/makefun-makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Competition](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the makefun-x-reposts-02 bounty ($500, top 50 share the pool):
seven quote posts by [@RenAmaki3](https://x.com/RenAmaki3), each quoting a
different post from make.fun's own X pool (@makefunai), each carrying
make.fun and the play code `makefun-clam-owl-owl` in its own words.

## The posts

`POSTS.json` at the repository root lists the seven posts, in the order
they were made — all from the one public account @RenAmaki3, each quoting
a different pool post. The score is the sum over all seven of
(likes + 2 × reposts + 2 × quotes), as read at the deadline.

## How it works

`main.ts` (Node 22, TypeScript as-is) copies `POSTS.json` from the
repository root to the output directory (`MAKEFUN_OUTPUT_DIR`, default
`out`). That is all the program does — the house reads the posts
themselves from X and writes its own counts file into `/output`.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
