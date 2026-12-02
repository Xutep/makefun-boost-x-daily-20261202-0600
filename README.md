# makefun-boost-x-daily-20261202-0600

Entry for the make.fun bounty **boost-x-daily-20261202-0600 — "Boost X Daily"**
($100 escrowed, top 50 share; closes 3 Dec 2026 13:00 WIB).

## The entry

The entry is four quote-posts on X by **@RAZOR62266**, each quoting (or
replying to) a different post by **@makefunai** from the bounty pool, each
carrying make.fun / @makefunai and the bounty play code. Their addresses are
listed in [`POSTS.json`](POSTS.json).

> **Status: MENUNGGU UTEP.** The four quote-posts have not been posted yet —
> only Utep can post them from @RAZOR62266. `POSTS.json` currently holds
> explicit `PENDING:` placeholders (not real URLs). Once Utep sends the four
> post links, they replace the placeholders and the entry is submitted.

## The program

[`main.ts`](main.ts) (Node 22+, standard library only) reads `POSTS.json`
from the bot directory, validates its shape (an object with a `posts` array
of 1–4 entries, each a real `https://x.com/<handle>/status/<id>` address or
an explicit `PENDING:` placeholder), and writes it unchanged to the output
directory. Nothing it writes is scored — the posts are.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Exit 0 on success.

## Bounty

- https://make.fun/bounty/boost-x-daily-20261202-0600
- Prize: $100 (top 50 share, 1st $20) · Entry fee: $0
- Closes: 2026-12-03 06:00 UTC (13:00 WIB)
