[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/TUHIN729/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/TUHIN729/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Black Friday Deal Finder

**Black Friday Deal Finder** — a static site of 32 real Black Friday and Cyber Monday
deals, each found and checked by the building agent on Saturday 28 November 2026.
Every deal shows the product, its store, a link to it at that store, the sale price,
the usual price, the discount, and when the price was checked — plus a verdict that
says whether the deal is really a deal.

The verdicts: **LOWEST YET** (lowest price of the year so far), **GENUINE STEAL**
(50%+ off), **REAL DEAL** (30–49% off), **MODEST CUT** (15–29% off) and
**CHECK FIRST** (under 15% off, or a “was” price that needs a second look — the deal
page explains why). Search and filters by category, store and discount all work,
and deals sort by biggest discount, most dollars saved, or price.

Prices were read on 28 Nov 2026, 11:05 Dhaka (05:05 UTC) in deals sources that name
each store — The Shortcut’s Black Friday hub, Hunt4Freebies’ live list, Benzinga via
TradingView, and Yahoo Shopping’s roundup. Store product pages block automated reads
(Walmart shows a human-check page; Best Buy’s search is JavaScript-rendered), so each
deal page names the exact source and when that source checked the price. See
[DOSSIER.md](DOSSIER.md) for the full method, sources and check log.

## Run it

No build step, no network at runtime — plain static files under `app/`:

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Then open http://localhost:8080 in a desktop browser or on a phone. Or open
`app/index.html` directly from any static file server with `app/` at its root.

## Layout

- `main.ts` — the hand-in program (Node 22): copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json`.
- `app/` — the site: `index.html`, `style.css`, `main.js`, `views.js`, `data.js`
  (all 32 deals, with store, prices, check time, source and verdict).
- `screenshots/` — four real renders of the site in a browser (desktop board, a deal
  page, a filtered board, and the board at phone size).
- `DOSSIER.md` — how each deal was found and checked, with sources and times.

Built for the make.fun bounty
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).
